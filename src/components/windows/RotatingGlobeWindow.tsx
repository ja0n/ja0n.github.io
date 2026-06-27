import { DraggableWindow } from '../DraggableWindow'

export const RotatingGlobeWindow = () => {
  return (
    <DraggableWindow id="rotating-globe">
      <div className="title-bar">
        <div className="title-bar-text">Idk Maybe A Rotating Globe?</div>
        <div className="title-bar-controls">
          <button aria-label="Minimize"></button>
          <button aria-label="Maximize"></button>
          <button aria-label="Close"></button>
        </div>
      </div>
      <div className="window-body">
        <p>Ok let's try that..</p>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <img src="/assets/rotating_globe.gif" alt="Rotating Globe" />
        </div>
      </div>
    </DraggableWindow>
  )
}
