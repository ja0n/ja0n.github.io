import { useState } from 'react'
import { DemoWindow } from './DemoWindow'

const examples = [
  { story: 'fractal-tree', name: 'Fractal tree' },
  { story: 'beat-machine', name: 'Beat machine' },
  { story: 'mandelbrot', name: 'Mandelbrot' },
  { story: 'wire-up-a-page', name: 'Wire up a page' },
]

export const WirerWindow = () => {
  const [story, setStory] = useState(examples[0].story)

  return (
    <DemoWindow
      id="wirer-demos"
      name="Wirer"
      url={`https://ja0n.github.io/wirer/?path=/story/demos--${story}`}
      embedUrl={`https://ja0n.github.io/wirer/iframe.html?id=demos--${story}&viewMode=story`}
      // Any narrower and the demo hides its node editor
      frameStyle={{ minWidth: 1100, flexBasis: 660 }}
    >
      <label htmlFor="wirer-example">Example:</label>
      <select id="wirer-example" value={story} onChange={event => setStory(event.target.value)}>
        {examples.map(({ story, name }) => <option key={story} value={story}>{name}</option>)}
      </select>
    </DemoWindow>
  )
}
