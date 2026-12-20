import assert from 'node:assert/strict'
import { test } from 'node:test'
import { getFocusedId, windowReducer, type WindowState } from '../src/contexts/windowReducer.ts'

const make = (id: string, zIndex: number, isOpen = true): WindowState => ({
  id, zIndex, isOpen, position: { x: 0, y: 0 }, isMinimized: false, isMaximized: false, opensMaximized: false,
})
const start = [make('a', 1), make('b', 2), make('c', 3, false)]
const get = (s: WindowState[], id: string) => s.find(w => w.id === id)!

test('focus raises a window; closed windows are never focused', () => {
  assert.equal(getFocusedId(start), 'b')
  assert.equal(getFocusedId(windowReducer(start, { type: 'focus', id: 'a' })), 'a')
})

test('minimize passes focus on, open restores it', () => {
  const minimized = windowReducer(start, { type: 'minimize', id: 'b' })
  assert.equal(getFocusedId(minimized), 'a')
  const restored = windowReducer(minimized, { type: 'open', id: 'b' })
  assert.equal(getFocusedId(restored), 'b')
  assert.equal(get(restored, 'b').isMinimized, false)
})

test('maximize toggles and keeps the restore position', () => {
  const moved = windowReducer(start, { type: 'move', id: 'a', position: { x: 5, y: 6 } })
  const max = windowReducer(moved, { type: 'toggleMaximize', id: 'a' })
  assert.equal(get(max, 'a').isMaximized, true)
  const restored = windowReducer(max, { type: 'toggleMaximize', id: 'a' })
  assert.equal(get(restored, 'a').isMaximized, false)
  assert.deepEqual(get(restored, 'a').position, { x: 5, y: 6 })
})

test('reopening after close is unmaximized and on top', () => {
  let s = windowReducer(start, { type: 'toggleMaximize', id: 'a' })
  s = windowReducer(s, { type: 'close', id: 'a' })
  assert.equal(getFocusedId(s), 'b')
  s = windowReducer(s, { type: 'open', id: 'a' })
  assert.equal(getFocusedId(s), 'a')
  assert.equal(get(s, 'a').isMaximized, false)
})

test('a window that opens maximized does so again after restore and close', () => {
  let s: WindowState[] = [{ ...make('post', 1), isMaximized: true, opensMaximized: true }]
  s = windowReducer(s, { type: 'toggleMaximize', id: 'post' })
  assert.equal(get(s, 'post').isMaximized, false)
  s = windowReducer(s, { type: 'close', id: 'post' })
  s = windowReducer(s, { type: 'open', id: 'post' })
  assert.equal(get(s, 'post').isMaximized, true)
})

test('all windows minimized or closed means no focus', () => {
  const s = ['a', 'b'].reduce((acc, id) => windowReducer(acc, { type: 'minimize', id }), start)
  assert.equal(getFocusedId(s), null)
})
