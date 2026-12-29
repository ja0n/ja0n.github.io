import { PointerEvent, ReactNode, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from '@tanstack/react-router'
import Draggable from 'react-draggable'
import type { DraggableData, DraggableEvent } from 'react-draggable'
import { useWindowManager } from '../contexts/WindowManagerContext'
import { TASKBAR_HEIGHT, useViewport } from '../viewport'
import { windowDefs } from '../windows'

interface DraggableWindowProps {
  id: string
  children: ReactNode
  /** Leaves out the grey frame, for windows you can see through */
  frameless?: boolean
}

// :D
const DraggableComponent = Draggable as any

export const DraggableWindow = ({ id, children, frameless }: DraggableWindowProps) => {
  const { windows, focusedId, dispatch } = useWindowManager()
  const { width, height, isMobile } = useViewport()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const nodeRef = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState<{ width: number; height: number }>()
  const grip = useRef({ x: 0, y: 0, width: 0, height: 0 })

  const def = windowDefs.find(w => w.id === id)!
  const { position, zIndex, isOpen, isMinimized, isMaximized } = windows.find(w => w.id === id)!
  const isFocused = focusedId === id

  useEffect(() => {
    const node = nodeRef.current
    if (isFocused && node && !node.contains(document.activeElement)) node.focus({ preventScroll: true })
  }, [isFocused])

  // Centers phone windows each time they open, or the screen changes width
  useLayoutEffect(() => {
    const node = nodeRef.current
    const area = node?.parentElement
    if (!isMobile || !node?.offsetWidth || !area) return
    // Measured without the cap that follows from the old position
    const { maxHeight } = node.style
    node.style.maxHeight = '100%'
    const x = Math.round((area.clientWidth - node.offsetWidth) / 2)
    const y = Math.round((area.clientHeight - node.offsetHeight) / 2)
    node.style.maxHeight = maxHeight
    dispatch({ type: 'move', id, position: { x, y } })
  }, [isOpen, isMobile, width, id, dispatch])

  if (!isOpen) return null

  const close = () => {
    dispatch({ type: 'close', id })
    setSize(undefined)
    if (pathname === `/${id}`) navigate({ to: '/' })
  }

  const toggleMaximize = () => dispatch({ type: 'toggleMaximize', id })

  // Keeps the title bar reachable after the browser window shrinks
  const visiblePosition = {
    x: Math.max(0, Math.min(position.x, width - 120)),
    y: Math.max(0, Math.min(position.y, height - TASKBAR_HEIGHT - 24)),
  }

  const startResize = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    const node = nodeRef.current!
    grip.current = { x: e.clientX, y: e.clientY, width: node.offsetWidth, height: node.offsetHeight }
  }

  const resize = (e: PointerEvent<HTMLDivElement>) => {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return
    const start = grip.current
    const area = nodeRef.current!.parentElement!
    setSize({
      width: Math.max(180, Math.min(start.width + e.clientX - start.x, area.clientWidth - visiblePosition.x)),
      height: Math.max(60, Math.min(start.height + e.clientY - start.y, area.clientHeight - visiblePosition.y)),
    })
  }

  const titleBar = (
    <div className={`title-bar ${isFocused ? '' : 'inactive'}`} onDoubleClick={toggleMaximize}>
      <div className="title-bar-text">{def.title}</div>
      <div className="title-bar-controls" onDoubleClick={e => e.stopPropagation()}>
        <button type="button" aria-label="Minimize" onClick={() => dispatch({ type: 'minimize', id })} />
        <button type="button" aria-label={isMaximized ? 'Restore' : 'Maximize'} onClick={toggleMaximize} />
        <button type="button" aria-label="Close" onClick={close} />
      </div>
    </div>
  )

  return (
    <DraggableComponent
      nodeRef={nodeRef}
      position={isMaximized ? { x: 0, y: 0 } : visiblePosition}
      onDrag={(_e: DraggableEvent, { x, y }: DraggableData) => dispatch({ type: 'move', id, position: { x, y } })}
      disabled={isMaximized}
      handle=".title-bar"
      cancel=".title-bar-controls"
      bounds="parent"
    >
      <div
        ref={nodeRef}
        role="dialog"
        aria-label={def.title}
        tabIndex={-1}
        className={`desktop-window ${frameless ? 'awesome-box' : 'window'} ${isMobile ? 'mobile' : ''} ${isMaximized ? 'full-screen' : ''}`}
        style={{
          width: isMobile ? (size?.width ?? '92%') : def.width,
          height: isMobile ? size?.height : undefined,
          maxHeight: isMaximized ? undefined : isMobile ? `calc(100% - ${visiblePosition.y}px)` : undefined,
          zIndex,
          display: isMinimized ? 'none' : undefined,
        }}
        onPointerDown={() => dispatch({ type: 'focus', id })}
      >
        {frameless ? <div className="window">{titleBar}</div> : titleBar}
        {children}
        {isMobile && !isMaximized && !frameless && (
          <div
            className="resize-grip"
            aria-hidden
            onPointerDown={startResize}
            onPointerMove={resize}
          />
        )}
      </div>
    </DraggableComponent>
  )
}
