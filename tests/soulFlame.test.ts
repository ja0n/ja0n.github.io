import assert from 'node:assert/strict'
import { test } from 'node:test'
import { soulFlameDocument } from '../src/soulFlame.ts'

test('only the webcam source can turn the camera on', () => {
  assert.match(soulFlameDocument('webcam'), /if \(true\) \{\s+onStatus\('Waiting for the webcam/)
  assert.match(soulFlameDocument('sample'), /if \(false\) \{\s+onStatus\('Waiting for the webcam/)
})
