import assert from 'node:assert/strict'
import { test } from 'node:test'
import { groupPostsByMonth } from '../src/blog/utils/groupPosts.ts'

test('posts are grouped by year and month in the order given', () => {
  const [a, b, c, d] = ['2026-12-23', '2026-12-01', '2026-01-01', '2025-01-31'].map(date => ({ date }))
  assert.deepEqual(groupPostsByMonth([a, b, c, d]), [
    { year: '2026', months: [{ month: 'December', posts: [a, b] }, { month: 'January', posts: [c] }] },
    { year: '2025', months: [{ month: 'January', posts: [d] }] },
  ])
  assert.deepEqual(groupPostsByMonth([]), [])
})
