import { DraggableWindow } from '../DraggableWindow'

export const VibeCheckWindow = () => {
  return (
    <DraggableWindow id="vibe-check" style={{ width: '250px' }}>
      <div className="title-bar">
        <div className="title-bar-text">Vibe Check</div>
        <div className="title-bar-controls">
          <button aria-label="Minimize"></button>
          <button aria-label="Maximize"></button>
          <button aria-label="Close"></button>
        </div>
      </div>
      <div className="window-body">
        <p>Are you vibing?</p>
        <section className="field-row" style={{ justifyContent: 'flex-end' }}>
          <button>Yup</button>
          <button>Nope</button>
        </section>
      </div>
    </DraggableWindow>
  )
}
