import { sketchDocument } from '../utils/sketch';

export const SketchWindow = ({ code, onClose }: { code: string; onClose: () => void }) => (
  <section className="window" aria-label="Sketch">
    <div className="title-bar">
      <div className="title-bar-text">Sketch</div>
      <div className="title-bar-controls">
        <button type="button" aria-label="Close" onClick={onClose} />
      </div>
    </div>
    <div className="window-body">
      <iframe
        title="Running sketch"
        sandbox="allow-scripts"
        srcDoc={sketchDocument(code)}
        // The sketch only hears the keyboard while it has focus
        onLoad={event => event.currentTarget.focus({ preventScroll: true })}
      />
    </div>
  </section>
);
