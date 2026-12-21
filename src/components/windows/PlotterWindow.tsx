import { DraggableWindow } from '../DraggableWindow'

const PLOTTER_URL = 'https://ja0n.github.io/plotter.js/'

export const PlotterWindow = () => (
  <DraggableWindow id="plotter">
    <div className="window-body demo">
      <section className="field-row">
        <a href={PLOTTER_URL} target="_blank" rel="noopener">Open in new tab</a>
      </section>
      <iframe title="plotter.js demo" src={PLOTTER_URL} />
    </div>
  </DraggableWindow>
)
