'use strict'

const http = require('http')
const test = require('ava')
const { setTimeout } = require('timers/promises')
const { default: got } = require('got')

const cacheableResponse = require('..')
const { runServer } = require('./helpers')

// `path` is the request-target. got/URL would treat `//host` as scheme-relative.
const rawRequest = (url, target) =>
  new Promise((resolve, reject) => {
    const req = http.request(
      {
        hostname: '127.0.0.1',
        port: new URL(url).port,
        path: target
      },
      res => {
        const chunks = []
        res.on('data', chunk => chunks.push(chunk))
        res.on('end', () =>
          resolve({
            statusCode: res.statusCode,
            headers: res.headers,
            body: Buffer.concat(chunks).toString()
          })
        )
      }
    )
    req.on('error', reject)
    req.end()
  })

test('compress support', async t => {
  const url = await runServer(
    t,
    cacheableResponse({
      compress: true,
      // Shorter than the default stale window; disable it so a fresh entry is a HIT.
      staleTtl: false,
      get: ({ req, res }) => {
        return {
          data: { foo: 'bar' },
          ttl: 30000,
          createdAt: Date.now(),
          foo: { bar: true }
        }
      },
      send: ({ data, headers, res, req, ...props }) => {
        res.end('Hello World')
      }
    })
  )
  const { headers: headersOne } = await got(`${url}/kikobeats`)
  t.is(headersOne['x-cache-status'], 'MISS')
  const { headers: headersTwo } = await got(`${url}/kikobeats`)
  t.is(headersTwo['x-cache-status'], 'HIT')
  t.is(headersOne.etag, headersTwo.etag)
})

test('compressed entries written as raw buffers still hit', async t => {
  const Keyv = require('@keyvhq/core')
  const createCompress = require('compress-brotli')
  const cache = new Keyv({ namespace: 'ssr' })
  const { compress } = createCompress({ enable: true })
  await cache.set(
    '/compat',
    await compress({ data: { foo: 'from-raw' }, createdAt: Date.now() }),
    86400000
  )

  const url = await runServer(
    t,
    cacheableResponse({
      cache,
      compress: true,
      staleTtl: false,
      get: () => ({ data: { foo: 'fresh' } }),
      send: ({ data, res }) => res.end(data.foo)
    })
  )

  const { headers, body } = await got(`${url}/compat`)
  t.is(headers['x-cache-status'], 'HIT')
  t.is(body, 'from-raw')
})

test('uncompressed values keep their own compressed field', async t => {
  const url = await runServer(
    t,
    cacheableResponse({
      get: () => ({ data: { foo: 'bar' }, compressed: { algo: 'br' } }),
      send: ({ data, compressed, res }) =>
        res.end(`${data.foo}|${compressed.algo}`)
    })
  )

  const miss = await got(`${url}/kikobeats`)
  t.is(miss.headers['x-cache-status'], 'MISS')
  t.is(miss.body, 'bar|br')

  const hit = await got(`${url}/kikobeats`)
  t.is(hit.headers['x-cache-status'], 'HIT')
  t.is(hit.body, 'bar|br')
})

test('exit early is response was written', async t => {
  let isEnd = false
  const end = (res, msg) => {
    isEnd = true
    res.end(msg)
  }
  const url = await runServer(
    t,
    cacheableResponse({
      get: ({ res }) => !isEnd && end(res, 'get'),
      send: ({ res }) => !isEnd && end(res, 'send')
    })
  )
  const res = await got(`${url}/kikobeats`)
  t.is(res.body, 'get')
})

test('prevent send if get throws an error', async t => {
  let getCalls = 0
  let isSendCalled = false
  const url = await runServer(
    t,
    cacheableResponse({
      compress: true,
      get: () => {
        ++getCalls
        throw Error()
      },
      send: ({ res }) => {
        isSendCalled = true
        res.end('Hello World')
      }
    }),
    { throwErrors: false }
  )

  const { response } = await t.throwsAsync(
    got(`${url}/kikobeats`, { retry: { limit: 0 } })
  )

  t.is(response?.statusCode, 500)
  t.is(getCalls, 1)
  t.false(isSendCalled)
})

test('return empty 304 response when If-None-Match matches ETag', async t => {
  const url = await runServer(
    t,
    cacheableResponse({
      get: ({ req, res }) => {
        return {
          data: { foo: 'bar' },
          ttl: 1000,
          createdAt: Date.now(),
          foo: { bar: true }
        }
      },
      send: ({ data, headers, res, req, ...props }) => {
        res.end('Hello World')
      }
    })
  )
  const { headers } = await got(`${url}/kikobeats`)
  const { body, statusCode } = await got(`${url}/kikobeats`, {
    headers: { 'If-None-Match': headers.etag }
  })
  t.is(statusCode, 304)
  t.is(body, '')
})

test('non origin-form request targets do not poison the origin-form cache', async t => {
  const url = await runServer(
    t,
    cacheableResponse({
      staleTtl: false,
      get: ({ req }) => ({
        data: { path: req.url },
        ttl: 86400000,
        createdAt: Date.now()
      }),
      send: ({ data, res }) => {
        res.end(data.path)
      }
    })
  )

  const poisoned = await rawRequest(url, '//evil.com/')
  t.is(poisoned.body, '//evil.com/')
  t.is(poisoned.headers['x-cache-status'], 'MISS')

  const home = await rawRequest(url, '/')
  t.is(home.body, '/')
  t.is(home.headers['x-cache-status'], 'MISS')

  await rawRequest(url, '//evil.com/?force=true')
  const homeAfterForce = await rawRequest(url, '/')
  t.is(homeAfterForce.body, '/')
  t.is(homeAfterForce.headers['x-cache-status'], 'HIT')

  const dotted = await rawRequest(url, '//x/../../')
  t.is(dotted.body, '//x/../../')
  t.is(dotted.headers['x-cache-status'], 'MISS')

  const homeAfterDot = await rawRequest(url, '/')
  t.is(homeAfterDot.body, '/')
  t.is(homeAfterDot.headers['x-cache-status'], 'HIT')

  const absolute = await rawRequest(url, 'http://evil.com/')
  t.is(absolute.body, 'http://evil.com/')
  t.is(absolute.headers['x-cache-status'], 'MISS')

  const homeAfterAbsolute = await rawRequest(url, '/')
  t.is(homeAfterAbsolute.body, '/')
  t.is(homeAfterAbsolute.headers['x-cache-status'], 'HIT')
})

const countArrivals = () => {
  const waiting = []
  let arrived = 0
  const arrive = () => {
    ++arrived
    waiting
      .filter(({ count }) => arrived >= count)
      .forEach(({ resolve }) => resolve())
  }
  const until = count =>
    new Promise(resolve =>
      arrived >= count ? resolve() : waiting.push({ count, resolve })
    )
  return { arrive, until }
}

const timeoutOf = req =>
  new URL(req.url, 'http://localhost').searchParams.get('timeout')

test('`pendingGroup` splits the pending `get` but not the cache entry', async t => {
  const NEVER_ANSWERED_MS = 2000
  const calls = []
  let shortEntered
  const shortInGet = new Promise(resolve => (shortEntered = resolve))
  let releaseShort
  const shortFails = new Promise(resolve => (releaseShort = resolve))
  const arrivals = countArrivals()

  const url = await runServer(
    t,
    cacheableResponse({
      key: ({ req }) => {
        arrivals.arrive()
        return new URL(req.url, 'http://localhost').pathname
      },
      pendingGroup: ({ req }) => timeoutOf(req),
      get: async ({ req }) => {
        const timeout = timeoutOf(req)
        calls.push(timeout)
        if (timeout === 'short') {
          shortEntered()
          await shortFails
          throw new Error('ran out of time')
        }
        return { data: { timeout } }
      },
      send: ({ data, res }) => res.end(data.timeout)
    }),
    { throwErrors: false }
  )
  t.teardown(releaseShort)

  const request = timeout =>
    got(`${url}/page?timeout=${timeout}`, {
      throwHttpErrors: false,
      retry: { limit: 0 }
    })

  const short = request('short')
  await shortInGet
  const sameGroup = request('short')
  await arrivals.until(2)
  const long = await Promise.race([
    request('long'),
    setTimeout(NEVER_ANSWERED_MS)
  ])

  t.is(long?.statusCode, 200)
  t.is(long.body, 'long')
  t.deepEqual(calls, ['short', 'long'])

  releaseShort()
  t.deepEqual(
    (await Promise.all([short, sameGroup])).map(({ statusCode }) => statusCode),
    [500, 500]
  )

  const cached = await request('short')
  t.is(cached.body, 'long')
  t.is(cached.headers['x-cache-status'], 'HIT')
  t.deepEqual(calls, ['short', 'long'])
})

test('requests for the same key share one pending `get` without `pendingGroup`', async t => {
  let calls = 0
  let release
  const released = new Promise(resolve => (release = resolve))
  const arrivals = countArrivals()

  const url = await runServer(
    t,
    cacheableResponse({
      key: ({ req }) => {
        arrivals.arrive()
        return req.url
      },
      get: async () => {
        ++calls
        await released
        return { data: 'shared' }
      },
      send: ({ data, res }) => res.end(data)
    })
  )
  t.teardown(release)

  const requests = [got(`${url}/page`), got(`${url}/page`)]
  await arrivals.until(2)
  release()

  t.deepEqual(
    (await Promise.all(requests)).map(({ body }) => body),
    ['shared', 'shared']
  )
  t.is(calls, 1)
})
