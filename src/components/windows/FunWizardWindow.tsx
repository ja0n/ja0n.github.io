import { DraggableWindow } from '../DraggableWindow'
import { useWindowManager } from '../../contexts/WindowManagerContext'

export const FunWizardWindow = () => {
  const { dispatch } = useWindowManager()

  const randomizePosition = () => {
    dispatch({
      type: 'move',
      id: 'fun-wizard',
      position: {
        x: Math.floor(Math.random() * Math.max(0, window.innerWidth - 250)),
        y: Math.floor(Math.random() * Math.max(0, window.innerHeight - 260)),
      },
    })
  }

  return (
    <DraggableWindow id="fun-wizard">
      <div className="window-body">
        <p>There's so much room for fun !!</p>
        <pre className="camouflage">
          {`    ∧＿∧
　 (｡･ω･｡)つ━☆・*。
  ⊂/   /　   ・゜
　 しーＪ　     °。+ * 。
　　　　　            .・`}
        </pre>
        <section className="field-row actions">
          <button type="button" onClick={randomizePosition}>* click *</button>
        </section>
      </div>
    </DraggableWindow>
  )
}
