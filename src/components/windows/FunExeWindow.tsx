import { DraggableWindow } from '../DraggableWindow'

export const FunExeWindow = () => {
  return (
    <div className="awesome-box">
      <DraggableWindow id="fun-exe">
        <div className="title-bar">
          <div className="title-bar-text">fun.exe</div>
          <div className="title-bar-controls">
            <button aria-label="Minimize"></button>
            <button aria-label="Maximize"></button>
            <button aria-label="Close"></button>
          </div>
        </div>
        <div className="window filter-black">
          <div className="window-body">
            <div>
              <h5>Uhhh</h5>
              <p>So much fun !!</p>
            </div>
          </div>
        </div>
      </DraggableWindow>
    </div>
  )
}
