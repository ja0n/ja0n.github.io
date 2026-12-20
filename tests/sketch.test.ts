import assert from 'node:assert/strict'
import { test } from 'node:test'
import { processMarkdown } from '../src/blog/utils/markdownProcessor.ts'
import { sketchCode, sketchDocument } from '../src/blog/utils/sketch.ts'

test('steps run with the blocks before them and full sketches run alone', () => {
  const blocks = [
    { kind: 'part', code: 'a' },
    { kind: 'step', code: 'b' },
    { kind: 'full', code: 'c' },
    { kind: 'step', code: 'd' },
  ]
  assert.equal(sketchCode(blocks, 1), 'a\nb')
  assert.equal(sketchCode(blocks, 2), 'c')
  assert.equal(sketchCode(blocks, 3), 'a\nb\nd')
})

test('code cannot close the script tag it runs in', () => {
  assert.ok(sketchDocument("text('</script>')").includes("text('<\\/script>')"))
})

test('only step and full sketch blocks get a Run button', async () => {
  const block = (info: string) => `\`\`\`${info}\nlet x\n\`\`\`\n\n`
  const { content } = await processMarkdown(
    ['js', 'js sketch=part', 'js sketch=step', 'js sketch=full'].map(block).join('')
  )
  assert.equal(content.match(/<button/g)?.length, 2)
  assert.deepEqual([...content.matchAll(/data-sketch="(\w+)"/g)].map(match => match[1]), ['part', 'step', 'full'])
  assert.match(content, /<\/button>\s*<pre><code[^>]*data-sketch="step"/)
})
