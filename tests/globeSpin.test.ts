import { test } from 'node:test'
import assert from 'node:assert/strict'
import { clampSpeed, GLOBE_FRAMES, MAX_SPEED, rotate, START_SPEED, stepSpin } from '../src/globeSpin.ts'

test('a full spin stops after about 20 seconds', () => {
  let spin = { frame: 0, speed: START_SPEED }
  for (let i = 0; i < 19; i++) spin = stepSpin(spin, 1)
  assert.ok(spin.speed > 0)
  spin = stepSpin(stepSpin(spin, 1), 1)
  assert.equal(spin.speed, 0)
  assert.equal(stepSpin(spin, 1).frame, spin.frame)
})

test('a backwards spin slows toward zero and frames wrap', () => {
  const spin = stepSpin({ frame: 1, speed: -START_SPEED }, 1)
  assert.equal(spin.frame, GLOBE_FRAMES + 1 - START_SPEED)
  assert.ok(spin.speed < 0 && spin.speed > -START_SPEED)
  assert.equal(rotate(GLOBE_FRAMES - 1, 2), 1)
})

test('flicks are capped in both directions', () => {
  assert.equal(clampSpeed(1e6), MAX_SPEED)
  assert.equal(clampSpeed(-1e6), -MAX_SPEED)
})
