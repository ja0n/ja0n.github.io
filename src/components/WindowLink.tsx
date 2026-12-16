import { ReactNode } from 'react'
import { Link } from '@tanstack/react-router'
import { useWindowManager } from '../contexts/WindowManagerContext'

interface WindowLinkProps {
  id: string
  tab?: string
  onClick?: () => void
  children: ReactNode
}

export const WindowLink = ({ id, tab, onClick, children }: WindowLinkProps) => {
  const { dispatch } = useWindowManager()

  // Following a link to the current URL does nothing, so a minimized window needs the dispatch
  const open = () => {
    dispatch({ type: 'open', id })
    onClick?.()
  }

  return (
    <Link to="/$windowId" params={{ windowId: id }} search={tab ? { tab } : {}} onClick={open}>
      {children}
    </Link>
  )
}
