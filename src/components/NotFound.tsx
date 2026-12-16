import { Link, useLocation } from '@tanstack/react-router'

export const NotFound = () => {
  const { pathname } = useLocation()

  return (
    <div className="window error-dialog" role="alertdialog" aria-label="Page not found">
      <div className="title-bar">
        <div className="title-bar-text">Page not found</div>
      </div>
      <div className="window-body">
        <p>Cannot find '{pathname}'. Check the address, or go back to the desktop.</p>
        <Link to="/" className="link-button">Go to desktop</Link>
      </div>
    </div>
  )
}
