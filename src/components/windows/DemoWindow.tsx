import type { CSSProperties, ReactNode } from 'react'
import { DraggableWindow } from '../DraggableWindow'

interface DemoWindowProps {
  id: string
  name: string
  url: string
  /** What the window loads, when it is not the page at `url` */
  embedUrl?: string
  frameStyle?: CSSProperties
  children?: ReactNode
}

export const DemoWindow = ({ id, name, url, embedUrl = url, frameStyle, children }: DemoWindowProps) => (
  <DraggableWindow id={id}>
    <div className="window-body demo">
      <section className="field-row">
        {children}
        <a href={url} target="_blank" rel="noopener">Open in new tab</a>
      </section>
      {/* Without the key, each new URL would add a step to the browser's Back button */}
      <iframe key={embedUrl} title={`${name} demo`} src={embedUrl} style={frameStyle} />
    </div>
  </DraggableWindow>
)
