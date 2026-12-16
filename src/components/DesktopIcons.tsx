import { launchableWindows } from '../windows'
import { WindowLink } from './WindowLink'

const shortTitles: Record<string, string> = { 'rotating-globe': 'Globe' }

export const DesktopIcons = () => {
  const [myWorld, ...rest] = launchableWindows

  return (
    <nav className="desktop-icons" aria-label="Desktop">
      <WindowLink id={myWorld.id}>
        <i className={`hn ${myWorld.icon}`} aria-hidden /> <span>{myWorld.title}</span>
      </WindowLink>
      <WindowLink id={myWorld.id} tab="projects">
        <i className="hn hn-folder" aria-hidden /> <span>Projects</span>
      </WindowLink>
      {rest.map(({ id, icon, title }) => (
        <WindowLink key={id} id={id}>
          <i className={`hn ${icon}`} aria-hidden /> <span>{shortTitles[id] ?? title}</span>
        </WindowLink>
      ))}
    </nav>
  )
}
