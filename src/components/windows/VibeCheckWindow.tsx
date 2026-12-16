import { useState } from 'react'
import { useWindowManager } from '../../contexts/WindowManagerContext'
import { splash } from '../../ripples'
import { DraggableWindow } from '../DraggableWindow'

export const VibeCheckWindow = () => {
  const { dispatch } = useWindowManager()
  const [isVibing, setIsVibing] = useState(false)

  const confirmVibe = () => {
    setIsVibing(true)
    splash()
  }

  return (
    <DraggableWindow id="vibe-check">
      <div className="window-body">
        <p aria-live="polite">{isVibing ? 'Nice.' : 'Are you vibing?'}</p>
        <section className="field-row actions">
          <button type="button" onClick={confirmVibe}>Yup</button>
          <button type="button" onClick={() => dispatch({ type: 'open', id: 'daily-routine' })}>Nope</button>
        </section>
      </div>
    </DraggableWindow>
  )
}
