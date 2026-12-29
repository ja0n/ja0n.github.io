import { KeyboardEvent, ReactNode, useRef } from 'react'
import { useNavigate, useSearch } from '@tanstack/react-router'
import { DraggableWindow } from '../DraggableWindow'
import { ControlPanel } from '../ControlPanel'
import { WindowLink } from '../WindowLink'
import bio from '../../content/bio.md'
import contact from '../../content/contact.md'
import interests from '../../content/interests.md'
import { projects } from '../../content/projects'
import type { MarkdownDocument } from '../../blog/types'

const Document = ({ source }: { source: MarkdownDocument }) => (
  <div className="document" dangerouslySetInnerHTML={{ __html: source.content }} />
)

const Bio = () => (
  <>
    <Document source={bio} />
    <iframe
      className="youtube-video"
      src="https://www.youtube-nocookie.com/embed/nzQWYHHqvIw"
      title="Bruce Lee Philosophy"
      loading="lazy"
      allow="encrypted-media; picture-in-picture"
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen
    />
  </>
)

const Projects = () => (
  <ul className="document project-list">
    {projects.map(({ name, description, tech, url, demo, demoWindow }) => (
      <li key={name}>
        <h2>{url ? <a href={url} target="_blank" rel="noopener">{name}</a> : name}</h2>
        <p>{description}</p>
        <p className="project-meta">{tech}</p>
        {demo && (
          <p className="project-meta">
            {demoWindow && <WindowLink id={demoWindow}>Live demo</WindowLink>}
            <a href={demo} target="_blank" rel="noopener">{demoWindow ? 'Open in new tab' : 'Live demo'}</a>
          </p>
        )}
      </li>
    ))}
  </ul>
)

const tabs: { id: string; label: string; content: ReactNode }[] = [
  { id: 'bio', label: 'My computer (bio)', content: <Bio /> },
  { id: 'projects', label: 'Projects', content: <Projects /> },
  { id: 'interests', label: 'Interests', content: <Document source={interests} /> },
  { id: 'contact', label: 'Contact', content: <Document source={contact} /> },
  { id: 'control-panel', label: 'Control panel', content: <ControlPanel /> },
]

export const MyWorldWindow = () => {
  const { tab } = useSearch({ strict: false })
  const navigate = useNavigate()

  // The URL only names a tab while this window is the one addressed; otherwise keep the last one
  const lastTab = useRef(tabs[0])
  const active = tabs.find(t => t.id === tab) ?? lastTab.current
  lastTab.current = active

  const selectTab = (id: string) =>
    navigate({ to: '/$windowId', params: { windowId: 'my-world' }, search: { tab: id }, replace: true })

  const handleKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!step) return
    const next = tabs[(tabs.indexOf(active) + step + tabs.length) % tabs.length]
    selectTab(next.id)
    document.getElementById(`tab-${next.id}`)?.focus()
  }

  return (
    <DraggableWindow id="my-world">
      <div className="window-body my-world">
        <p>Hello, world!</p>
        <menu role="tablist" onKeyDown={handleKeyDown}>
          {tabs.map(({ id, label }) => (
            <li
              key={id}
              id={`tab-${id}`}
              role="tab"
              aria-selected={id === active.id}
              aria-controls="my-world-panel"
              tabIndex={id === active.id ? 0 : -1}
              onClick={() => selectTab(id)}
            >
              {label}
            </li>
          ))}
        </menu>
        <div className="window" role="tabpanel" id="my-world-panel" aria-labelledby={`tab-${active.id}`}>
          <div className="window-body" key={active.id}>{active.content}</div>
        </div>
      </div>
    </DraggableWindow>
  )
}
