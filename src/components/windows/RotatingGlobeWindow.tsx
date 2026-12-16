import globe from '../../../assets/rotating_globe.webp'
import { DraggableWindow } from '../DraggableWindow'

export const RotatingGlobeWindow = () => {
  return (
    <DraggableWindow id="rotating-globe">
      <div className="window-body">
        <p>Ok let's try that..</p>
        <img className="globe" src={globe} alt="Rotating globe" width="165" height="165" />
      </div>
    </DraggableWindow>
  )
}
