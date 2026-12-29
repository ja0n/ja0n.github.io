import { test } from 'node:test'
import assert from 'node:assert/strict'
import { clampSpin, fromDrag, MAX_SPEED, slowDown, speedOf, START_SPEED } from '../src/globeSpin.ts'

const secondsToStop = (speed: number) => {
  let spin = { x: 0, y: speed }
  let frames = 0
  while (speedOf(spin) && frames < 6000) {
    spin = slowDown(spin, 1 / 60)
    frames++
  }
  assert.deepEqual(slowDown(spin, 1), spin)
  return frames / 60
}

test('a spin stops in about 10 seconds, and the hardest flick before 20', () => {
  assert.ok(Math.abs(secondsToStop(START_SPEED) - 10) < 1)
  assert.ok(secondsToStop(MAX_SPEED) < 20)
  const fast = MAX_SPEED - speedOf(slowDown({ x: 0, y: MAX_SPEED }, 0.1))
  const slow = START_SPEED - speedOf(slowDown({ x: 0, y: START_SPEED }, 0.1))
  assert.ok(fast > slow)
})

test('a diagonal spin keeps its direction while slowing', () => {
  const spin = slowDown({ x: -0.3, y: 0.4 }, 1)
  assert.ok(speedOf(spin) < 0.5)
  assert.ok(Math.abs(spin.x / spin.y - -0.75) < 1e-9)
})

test('drags map to axes and flicks are capped', () => {
  const drag = fromDrag(10, 0)
  assert.equal(drag.x, 0)
  assert.ok(drag.y > 0)
  assert.ok(Math.abs(speedOf(clampSpin({ x: 1e6, y: 1e6 })) - MAX_SPEED) < 1e-9)
  assert.deepEqual(clampSpin({ x: 0, y: 0 }), { x: 0, y: 0 })
})
