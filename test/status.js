'use strict'

const { setTimeout } = require('timers/promises')
const Keyv = require('@keyvhq/core')
const test = require('ava')
const { default: got } = require('got')

const cacheableResponse = require('..')
const { runServer } = require('./helpers')

test('MISS for first access', async t => {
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
  t.is(headers['x-cache-status'], 'MISS')
})

test('MISS for undefined data value', async t => {
  const url = await runServer(
    t,
    cacheableResponse({
      get: ({ req, res }) => undefined,
      send: ({ data, headers, res, req, ...props }) => {
        res.end('Hello World')
      }
    })
  )
  t.is((await got(`${url}/kikobeats`)).headers['x-cache-status'], 'MISS')
  t.is((await got(`${url}/kikobeats`)).headers['x-cache-status'], 'MISS')
})

test('MISS for null data value', async t => {
  const url = await runServer(
    t,
    cacheableResponse({
      get: ({ req, res }) => null,
      send: ({ data, headers, res, req, ...props }) => {
        res.end('Hello World')
      }
    })
  )
  const { headers } = await got(`${url}/kikobeats`)
  t.is(headers['x-cache-status'], 'MISS')
  t.is(headers['cache-control'], 'private, no-cache, no-store, max-age=0')
  t.is((await got(`${url}/kikobeats`)).headers['x-cache-status'], 'MISS')
})

test('MISS for null data value with If-None-Match', async t => {
  const url = await runServer(
    t,
    cacheableResponse({
      get: ({ req, res }) => null,
      send: ({ data, headers, res, req, ...props }) => {
        res.end('Hello World')
      }
    })
  )
  const { headers } = await got(`${url}/kikobeats`)
  const { body, statusCode } = await got(`${url}/kikobeats`, {
    headers: { 'If-None-Match': headers.etag }
  })
  t.is(statusCode, 200)
  t.is(body, 'Hello World')
  t.is((await got(`${url}/kikobeats`)).headers['x-cache-status'], 'MISS')
})

test('EXPIRED after cache expiration', async t => {
  const url = await runServer(
    t,
    cacheableResponse({
      staleTtl: false,
      get: ({ req, res }) => {
        return {
          data: { foo: 'bar' },
          ttl: 1,
          createdAt: Date.now(),
          foo: { bar: true }
        }
      },
      send: ({ data, headers, res, req, ...props }) => {
        res.end('Hello World')
      }
    })
  )
  const doRequest = () => got(`${url}/kikobeats`)
  t.is((await doRequest()).headers['x-cache-status'], 'MISS')
  t.is((await doRequest()).headers['x-cache-status'], 'EXPIRED')
})

test('BYPASS for forcing refresh when response is stale', async t => {
  let index = 0
  const url = await runServer(
    t,
    cacheableResponse({
      staleTtl: 80,
      ttl: 100,
      get: ({ req, res }) => {
        return {
          data: { value: ++index },
          createdAt: Date.now()
        }
      },
      send: ({ data, headers, res, req, ...props }) => {
        res.end(data.value.toString())
      }
    })
  )
  t.is((await got(`${url}/kikobeats`)).body, '1')
  await setTimeout(25)
  t.is((await got(`${url}/kikobeats`)).headers['x-cache-status'], 'STALE')
  const { body, headers } = await got(`${url}/kikobeats?force=true`)
  t.is(headers['x-cache-status'], 'BYPASS')
  t.not(body, '1')
  t.is(body, String(index))
})

test('BYPASS when req.query is a raw query string', async t => {
  let index = 0
  const cache = cacheableResponse({
    get: () => ({
      data: { value: ++index },
      ttl: 86400000,
      staleTtl: false,
      createdAt: Date.now()
    }),
    send: ({ data, res }) => res.end(data.value.toString())
  })
  const url = await runServer(t, async ({ req, res }) => {
    const q = req.url.indexOf('?')
    req.query = q === -1 ? null : req.url.slice(q + 1)
    await cache({ req, res })
  })
  t.is((await got(`${url}/kikobeats`)).headers['x-cache-status'], 'MISS')
  t.is((await got(`${url}/kikobeats`)).headers['x-cache-status'], 'HIT')
  const { body, headers } = await got(`${url}/kikobeats?force=true`)
  t.is(headers['x-cache-status'], 'BYPASS')
  t.is(headers['cache-control'], 'private, no-cache, no-store, max-age=0')
  t.is(body, '2')
  const { body: cached, headers: cachedHeaders } = await got(`${url}/kikobeats`)
  t.is(cachedHeaders['x-cache-status'], 'HIT')
  t.is(cached, '2')
})

test('BYPASS for forcing refresh', async t => {
  let index = 0
  const url = await runServer(
    t,
    cacheableResponse({
      get: ({ req, res }) => {
        return {
          data: { value: ++index },
          ttl: 86400000,
          staleTtl: false,
          createdAt: Date.now()
        }
      },
      send: ({ data, headers, res, req, ...props }) => {
        res.end(data.value.toString())
      }
    })
  )
  const { body: bodyOne, headers: headersOne } = await got(`${url}/kikobeats`)
  t.is(headersOne['x-cache-status'], 'MISS')
  t.is(bodyOne, '1')
  const { body: bodyTwo, headers: headersTwo } = await got(`${url}/kikobeats`)
  t.is(headersTwo['x-cache-status'], 'HIT')
  t.is(bodyTwo, '1')
  const { body: bodyThree, headers: headersThree } = await got(
    `${url}/kikobeats?force=true`
  )
  t.is(headersThree['x-cache-status'], 'BYPASS')
  t.is(headersThree['cache-control'], 'private, no-cache, no-store, max-age=0')
  t.is(bodyThree, '2')
  const { body: bodyFour, headers: headersFour } = await got(`${url}/kikobeats`)
  t.is(headersFour['x-cache-status'], 'HIT')
  t.is(bodyFour, '2')
})

test('BYPASS for custom key force query string', async t => {
  let index = 0
  const url = await runServer(
    t,
    cacheableResponse({
      staleTtl: false,
      key: ({ req }) => {
        const urlObj = new URL(req.url, 'http://localhost')
        return [urlObj.pathname, urlObj.searchParams.get('force')]
      },
      get: () => ({
        data: { value: ++index },
        ttl: 86400000,
        createdAt: Date.now()
      }),
      send: ({ data, res }) => res.end(data.value.toString())
    })
  )
  t.is((await got(`${url}/kikobeats`)).body, '1')
  const { body, headers } = await got(`${url}/kikobeats?force=true`)
  t.is(headers['x-cache-status'], 'BYPASS')
  t.is(headers['cache-control'], 'private, no-cache, no-store, max-age=0')
  t.is(body, '2')
  t.is(index, 2)
})

test('BYPASS for custom key force query string with a falsy value', async t => {
  let index = 0
  const url = await runServer(
    t,
    cacheableResponse({
      staleTtl: false,
      key: ({ req }) => {
        const urlObj = new URL(req.url, 'http://localhost')
        return [urlObj.pathname, urlObj.searchParams.get('force')]
      },
      get: () => ({
        data: { value: ++index },
        ttl: 86400000,
        createdAt: Date.now()
      }),
      send: ({ data, res }) => res.end(data.value.toString())
    })
  )
  t.is((await got(`${url}/kikobeats`)).body, '1')
  const { body, headers } = await got(`${url}/kikobeats?force=false`)
  t.is(headers['x-cache-status'], 'BYPASS')
  t.is(body, '2')
  const { body: bodyThree, headers: headersThree } = await got(
    `${url}/kikobeats`
  )
  t.is(headersThree['x-cache-status'], 'HIT')
  t.is(bodyThree, '2')
})

test('STALE when response is stale', async t => {
  const url = await runServer(
    t,
    cacheableResponse({
      staleTtl: 80,
      ttl: 100,
      get: ({ req, res }) => {
        return {
          data: { foo: 'bar' },
          createdAt: Date.now(),
          foo: { bar: true }
        }
      },
      send: ({ data, headers, res, req, ...props }) => {
        res.end('Hello World')
      }
    })
  )
  t.is((await got(`${url}/kikobeats`)).headers['x-cache-status'], 'MISS')
  await setTimeout(20)
  t.is((await got(`${url}/kikobeats`)).headers['x-cache-status'], 'STALE')
  t.is((await got(`${url}/kikobeats`)).headers['x-cache-status'], 'HIT')
})

test('HIT for second access', async t => {
  const url = await runServer(
    t,
    cacheableResponse({
      staleTtl: false,
      get: ({ req, res }) => {
        return {
          data: { foo: 'bar' },
          ttl: 10000,
          createdAt: Date.now(),
          foo: { bar: true }
        }
      },
      send: ({ data, headers, res, req, ...props }) => {
        res.end('Hello World')
      }
    })
  )
  await got(`${url}/kikobeats`)
  const { headers } = await got(`${url}/kikobeats`)
  t.is(headers['x-cache-status'], 'HIT')
})

test('HIT after empty 304 response', async t => {
  const cache = new Keyv({ namespace: 'ssr' })
  const url = await runServer(
    t,
    cacheableResponse({
      staleTtl: false,
      cache,
      get: ({ req, res }) => {
        return {
          data: { foo: 'bar' },
          ttl: 10000,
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
  await cache.clear()
  await got(`${url}/kikobeats`, {
    headers: { 'If-None-Match': headersOne.etag }
  })
  const { headers: headersTwo } = await got(`${url}/kikobeats`)
  t.is(headersTwo['x-cache-status'], 'HIT')
})

test('custom bypass query parameter', async t => {
  const url = await runServer(
    t,
    cacheableResponse({
      bypassQueryParameter: 'bypass',
      get: ({ req, res }) => {
        return {
          data: { foo: 'bar' },
          ttl: 86400000,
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
  const { headers: headersThree } = await got(`${url}/kikobeats?bypass=true`)
  t.is(headersThree['x-cache-status'], 'BYPASS')
  const { headers: headersFour } = await got(`${url}/kikobeats`)
  t.is(headersFour['x-cache-status'], 'HIT')
  const { headers: headersFive } = await got(`${url}/kikobeats?force=true`)
  t.is(headersFive['x-cache-status'], 'MISS')
})
