import { ReactNode, useEffect, useRef } from 'react'
import { useLocation, useNavigate } from '@tanstack/react-router'
import Draggable from 'react-draggable'
import type { DraggableData, DraggableEvent } from 'react-draggable'
import { useWindowManager } from '../contexts/WindowManagerContext'
import { TASKBAR_HEIGHT, useViewport } from '../viewport'
import { windowDefs } from '../windows'

interface DraggableWindowProps {
  id: string
  children: ReactNode
  title?: string
  /** Leaves out the grey frame, for windows you can see through */
  frameless?: boolean
}

// :D
const DraggableComponent = Draggable as any

export const DraggableWindow = ({ id, children, title, frameless }: DraggableWindowProps) => {
  const { windows, focusedId, dispatch } = useWindowManager()
  const { width, height, isMobile } = useViewport()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const nodeRef = useRef<HTMLDivElement>(null)

  const def = windowDefs.find(w => w.id === id)!
  const { position, zIndex, isOpen, isMinimized, isMaximized } = windows.find(w => w.id === id)!
  const isFocused = focusedId === id
  const isFullScreen = isMobile || isMaximized
  const label = title ?? def.title

  useEffect(() => {
    const node = nodeRef.current
    if (isFocused && node && !node.contains(document.activeElement)) node.focus({ preventScroll: true })
  }, [isFocused])

  if (!isOpen) return null

  const close = () => {
    dispatch({ type: 'close', id })
    if (id === 'post' && pathname.startsWith('/posts/')) {
      dispatch({ type: 'open', id: 'blog' })
      navigate({ to: '/$windowId', params: { windowId: 'blog' } })
    } else if (pathname === `/${id}`) {
      navigate({ to: '/' })
    }
  }

  const toggleMaximize = () => {
    if (!isMobile) dispatch({ type: 'toggleMaximize', id })
  }

  // Keeps the title bar reachable after the browser window shrinks
  const visiblePosition = {
    x: Math.max(0, Math.min(position.x, width - 120)),
    y: Math.max(0, Math.min(position.y, height - TASKBAR_HEIGHT - 24)),
  }

  const titleBar = (
    <div className={`title-bar ${isFocused ? '' : 'inactive'}`} onDoubleClick={toggleMaximize}>
      <div className="title-bar-text">{label}</div>
      <div className="title-bar-controls" onDoubleClick={e => e.stopPropagation()}>
        <button type="button" aria-label="Minimize" onClick={() => dispatch({ type: 'minimize', id })} />
        {!isMobile && (
          <button type="button" aria-label={isMaximized ? 'Restore' : 'Maximize'} onClick={toggleMaximize} />
        )}
        <button type="button" aria-label="Close" onClick={close} />
      </div>
    </div>
  )

  return (
    <DraggableComponent
      nodeRef={nodeRef}
      position={isFullScreen ? { x: 0, y: 0 } : visiblePosition}
      onDrag={(_e: DraggableEvent, { x, y }: DraggableData) => dispatch({ type: 'move', id, position: { x, y } })}
      disabled={isFullScreen}
      handle=".title-bar"
      cancel=".title-bar-controls"
      bounds="parent"
    >
      <div
        ref={nodeRef}
        role="dialog"
        aria-label={label}
        tabIndex={-1}
        className={`desktop-window ${frameless ? 'awesome-box' : 'window'} ${isFullScreen ? 'full-screen' : ''}`}
        style={{ width: isFullScreen ? undefined : def.width, zIndex, display: isMinimized ? 'none' : undefined }}
        onPointerDown={() => dispatch({ type: 'focus', id })}
      >
        {frameless ? <div className="window">{titleBar}</div> : titleBar}
        {children}
      </div>
    </DraggableComponent>
  )
}
