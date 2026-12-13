import { test } from 'node:test'
import assert from 'node:assert/strict'
import { isTokenExpired } from './jwt.js'

const makeToken = (payload) => {
  const encode = (value) => Buffer.from(JSON.stringify(value)).toString('base64url')
  return `${encode({ alg: 'HS256' })}.${encode(payload)}.potpis`
}

test('token s budućim istekom nije istekao', () => {
  assert.equal(isTokenExpired(makeToken({ exp: 2000 }), 1_000_000), false)
})

test('token s prošlim istekom je istekao', () => {
  assert.equal(isTokenExpired(makeToken({ exp: 500 }), 1_000_000), true)
})

test('neispravan token smatra se isteklim', () => {
  assert.equal(isTokenExpired('ovo-nije-token'), true)
  assert.equal(isTokenExpired(null), true)
})
