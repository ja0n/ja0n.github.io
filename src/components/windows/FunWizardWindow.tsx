import { MouseEvent } from 'react'
import { DraggableWindow } from '../DraggableWindow'
import { useWindowManager } from '../../contexts/WindowManagerContext'

export const FunWizardWindow = () => {
  const { dispatch } = useWindowManager()

  const randomizePosition = (e: MouseEvent<HTMLButtonElement>) => {
    const node = e.currentTarget.closest<HTMLElement>('.desktop-window')!
    const area = node.parentElement!
    dispatch({
      type: 'move',
      id: 'fun-wizard',
      position: {
        x: Math.floor(Math.random() * Math.max(0, area.clientWidth - node.offsetWidth)),
        y: Math.floor(Math.random() * Math.max(0, area.clientHeight - node.offsetHeight)),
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
