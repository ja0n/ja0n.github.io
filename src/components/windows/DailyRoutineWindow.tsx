import { CSSProperties, ReactNode, useEffect, useState } from 'react'
import { useWindowManager } from '../../contexts/WindowManagerContext'
import { DraggableWindow } from '../DraggableWindow'

const ART = ` ˚∧＿∧  　+        —̳͟͞͞💗
(  •‿• )つ  —̳͟͞͞ 💗         —̳͟͞͞💗 +
(つ　 <                —̳͟͞͞💗
｜　 _つ      +  —̳͟͞͞💗         —̳͟͞͞💗 ˚
\`し´`.split(/(—\S*\s?💗)/u)

const readCpu = () => (Math.random() < 0.2 ? (
  <>
    <b>NaN%</b> xD
  </>
) : `${Math.floor(Math.random() * 101)}%`)

const CpuUsage = () => {
  const [usage, setUsage] = useState<ReactNode>('13%')

  useEffect(() => {
    const timer = setInterval(() => setUsage(readCpu()), 1000)
    return () => clearInterval(timer)
  }, [])

  return <p className="status-bar-field cpu-usage">CPU Usage: {usage}</p>
}

const Routine = () => {
  const { windows } = useWindowManager()
  const isMinimized = windows.find(w => w.id === 'daily-routine')!.isMinimized
  const [flight, setFlight] = useState(0)
  const fly = () => setFlight(count => count + 1)

  useEffect(() => {
    if (isMinimized) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'F1') return
      // Keeps the browser's own help page from opening
      e.preventDefault()
      fly()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isMinimized])

  return (
    <>
      <div className="window-body">
        <p>There are so many possibilities, let's start with the basics:</p>
        <ul>
          <li>Wake up</li>
          <li>Eat trash</li>
          <li>Get hit by a car</li>
        </ul>
        Here, take something to help..
        <pre key={flight} className={`camouflage hearts ${flight ? 'flying' : ''}`}>
          {ART.map((part, i) =>
            // The split puts the hearts at the odd positions
            i % 2 ? (
              <span key={i} style={{ '--i': (i - 1) / 2 } as CSSProperties}>
                {part}
              </span>
            ) : (
              part
            ),
          )}
        </pre>
        <section className="field-row actions">
          <button type="button" onClick={fly}>Help</button>
        </section>
      </div>
      <div className="status-bar">
        <p className="status-bar-field">Press F1 for help</p>
        <p className="status-bar-field">F1??</p>
        <CpuUsage />
      </div>
    </>
  )
}

export const DailyRoutineWindow = () => {
  return (
    <DraggableWindow id="daily-routine">
      <Routine />
    </DraggableWindow>
  )
}
