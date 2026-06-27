import { DraggableWindow } from '../DraggableWindow'
import { useWindowManager } from '../../contexts/WindowManagerContext'

export const FunWizardWindow = () => {
  const { updatePosition } = useWindowManager()

  const randomizePosition = () => {
    const randomX = Math.floor(Math.random() * window.innerWidth - 250)
    const randomY = Math.floor(Math.random() * window.innerHeight - 200)
    updatePosition('fun-wizard', { x: randomX, y: randomY })
  }

  return (
    <DraggableWindow id="fun-wizard">
      <div className="title-bar">
        <div className="title-bar-text">Fun Wizard</div>
        <div className="title-bar-controls">
          <button aria-label="Minimize"></button>
          <button aria-label="Maximize"></button>
          <button aria-label="Close"></button>
        </div>
      </div>
      <div className="window-body">
        <p>There's so much room for fun !!</p>
        <pre className="camouflage" style={{ paddingBottom: '6px' }}>
          {`    ∧＿∧
　 (｡･ω･｡)つ━☆・*。
  ⊂/   /　   ・゜
　 しーＪ　     °。+ * 。
　　　　　            .・`}
        </pre>
        <section className="field-row" style={{ justifyContent: 'flex-end' }}>
          <button onClick={randomizePosition}>* click *</button>
        </section>
      </div>
    </DraggableWindow>
  )
}
