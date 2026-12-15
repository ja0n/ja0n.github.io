import { Link } from '@tanstack/react-router'

export const Navigation = () => {
  return (
    <div className="window" style={{ position: 'fixed', top: '10px', right: '10px', width: '200px', zIndex: 1000 }}>
      <div className="title-bar">
        <div className="title-bar-text">Navigation</div>
        <div className="title-bar-controls">
          <button aria-label="Minimize"></button>
          <button aria-label="Maximize"></button>
          <button aria-label="Close"></button>
        </div>
      </div>
      <div className="window-body">
        <p>Jump to window:</p>
        <menu role="listbox">
          <li role="option">
            <Link to="/" style={{ color: 'inherit', textDecoration: 'none' }}>
              <i className="hn hn-home" /> Desktop (All Windows)
            </Link>
          </li>
          <li role="option">
            <Link to="/vibe-check" style={{ color: 'inherit', textDecoration: 'none' }}>
              <i className="hn hn-badge-check" /> Vibe Check
            </Link>
          </li>
          <li role="option">
            <Link to="/fun-wizard" style={{ color: 'inherit', textDecoration: 'none' }}>
              <i className="hn hn-sparkles" /> Fun Wizard
            </Link>
          </li>
          <li role="option">
            <Link to="/fun-exe" style={{ color: 'inherit', textDecoration: 'none' }}>
              <i className="hn hn-play" /> fun.exe
            </Link>
          </li>
          <li role="option">
            <Link to="/daily-routine" style={{ color: 'inherit', textDecoration: 'none' }}>
              <i className="hn hn-clipboard" /> Daily Routine
            </Link>
          </li>
          <li role="option">
            <Link to="/my-world" style={{ color: 'inherit', textDecoration: 'none' }}>
              <i className="hn hn-globe-americas" /> My World
            </Link>
          </li>
          <li role="option">
            <Link to="/rotating-globe" style={{ color: 'inherit', textDecoration: 'none' }}>
              <i className="hn hn-globe" /> Rotating Globe
            </Link>
          </li>
          <li role="option">
            <Link to="/blog" style={{ color: 'inherit', textDecoration: 'none' }}>
              <i className="hn hn-notebook" /> Blog
            </Link>
          </li>
        </menu>
      </div>
    </div>
  )
}
