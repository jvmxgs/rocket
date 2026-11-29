import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createExpeditionResult } from '../src/domain/expedition/result.js'

test('creates a temporary result from flight measurements', () => {
  const result = createExpeditionResult({
    startedAt: 1200,
    endedAt: 18250,
    startingY: 1080,
    lowestY: 24.4,
    coinsCollected: 3.8,
    terminationReason: 'fuel_depleted'
  })

  assert.deepEqual(result, {
    durationMs: 17050,
    maxAscent: 1056,
    coinsCollected: 3,
    terminationReason: 'fuel_depleted'
  })
})

test('clamps impossible negative measurements to zero', () => {
  const result = createExpeditionResult({
    startedAt: 100,
    endedAt: 50,
    startingY: 100,
    lowestY: 110,
    coinsCollected: -2,
    terminationReason: 'fuel_depleted'
  })

  assert.deepEqual(result, {
    durationMs: 0,
    maxAscent: 0,
    coinsCollected: 0,
    terminationReason: 'fuel_depleted'
  })
})
