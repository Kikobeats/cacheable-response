'use strict'

const createCompress = require('compress-brotli')
const memoize = require('@keyvhq/memoize')
const { etag } = require('etag')
const Keyv = require('@keyvhq/core')
const assert = require('assert')

const { createKey, isFunction, setHeaders, size } = require('./util')

const cacheableResponse = ({
  logger = () => {},
  bypassQueryParameter = 'force',
  cache = new Keyv({ namespace: 'ssr' }),
  compress: enableCompression = false,
  get: rawGet,
  key: getKey = createKey(bypassQueryParameter),
  pendingGroup,
  send,
  staleTtl: rawStaleTtl = 3600000,
  ttl: rawTtl = 86400000,
  ...compressOpts
} = {}) => {
  assert(rawGet, '.get required')
  assert(send, '.send required')

  const staleTtl = isFunction(rawStaleTtl)
    ? rawStaleTtl
    : ({ staleTtl = rawStaleTtl } = {}) => staleTtl

  const ttl = isFunction(rawTtl) ? rawTtl : ({ ttl = rawTtl } = {}) => ttl

  const { serialize, compress, decompress } = createCompress({
    enable: enableCompression,
    ...compressOpts
  })

  // memoize calls ttl/staleTtl on the stored value. A brotli payload is a
  // Buffer, so those fields would be invisible and every entry would keep the
  // default lifetime. Keep them beside the payload; raw buffers still load.
  const isCompressedEntry = value =>
    enableCompression &&
    value != null &&
    typeof value === 'object' &&
    Object.prototype.hasOwnProperty.call(value, 'compressed')

  const storeValue = async data => {
    const payload = await compress(data)
    if (!enableCompression || data == null || typeof data !== 'object') {
      return payload
    }
    return {
      compressed: payload,
      ttl: ttl(data),
      staleTtl: staleTtl(data)
    }
  }

  const loadValue = data =>
    isCompressedEntry(data) ? decompress(data.compressed) : decompress(data)

  const ttlOf = value => (isCompressedEntry(value) ? value.ttl : ttl(value))
  const staleTtlOf = value =>
    isCompressedEntry(value) ? value.staleTtl : staleTtl(value)

  const getEtag = input => etag(serialize(input))

  const get = opts =>
    Promise.resolve(rawGet(opts)).then(result => {
      if (result == null) return undefined
      if (typeof result !== 'object') return result
      // Persist createdAt at write time so HIT max-age can count down.
      const value = { ...result }
      value.etag = getEtag(value)
      if (value.createdAt == null) value.createdAt = Date.now()
      return value
    })

  // @keyvhq/memoize only treats forceExpiration === true as a forced refresh.
  const memoKey = (...args) => {
    const key = getKey(...args)
    return Array.isArray(key) ? [key[0], Boolean(key[1])] : key
  }

  const memoGet = memoize(get, cache, {
    key: memoKey,
    objectMode: true,
    pendingGroup,
    staleTtl: staleTtlOf,
    ttl: ttlOf,
    value: storeValue
  })

  const fn = async opts => {
    const { req, res } = opts
    const [raw, { forceExpiration, hasValue, key, isExpired, isStale }] =
      await memoGet(opts)

    if (res.writableEnded) return

    const result = (await loadValue(raw)) || {}
    const isHit = !forceExpiration && !isExpired && hasValue
    const preventCaching = raw == null

    const {
      createdAt = Date.now(),
      data = null,
      etag = getEtag(result),
      staleTtl: resultStaleTtl,
      ttl: resultTtl,
      ...props
    } = result

    // A cached value may itself have a `compressed` field. That is not the
    // storage envelope, so don't read lifetimes with the envelope predicate.
    const responseStaleTtl =
      resultStaleTtl === undefined ? staleTtl(result) : resultStaleTtl
    const responseTtl = resultTtl === undefined ? ttl(result) : resultTtl

    const ifNoneMatch = req.headers['if-none-match']
    const isModified = etag !== ifNoneMatch

    logger({
      key,
      isHit,
      isExpired,
      isStale,
      result: size(result) === 0,
      etag,
      ifNoneMatch,
      isModified
    })

    setHeaders({
      createdAt,
      etag,
      forceExpiration,
      hasValue,
      isHit,
      isStale,
      preventCaching,
      res,
      staleTtl: responseStaleTtl,
      ttl: responseTtl
    })

    if (hasValue && !forceExpiration && !isModified) {
      res.statusCode = 304
      res.end()
      return
    }

    return send({ data, res, req, ...props })
  }

  fn.getEtag = getEtag
  return fn
}

module.exports = cacheableResponse
module.exports.setHeaders = setHeaders
