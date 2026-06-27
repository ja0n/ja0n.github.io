import { useState, useEffect, ReactNode } from 'react'
import { useDraggable } from '@dnd-kit/core'
import { useWindowManager } from '../contexts/WindowManagerContext'

interface DraggableWindowProps {
  id: string
  children: ReactNode
  className?: string
  style?: React.CSSProperties
}

export const DraggableWindow = ({ id, children, className = '', style }: DraggableWindowProps) => {
  const { windows, focusedWindow, focusWindow } = useWindowManager()
  const [position, setPosition] = useState({ x: 0, y: 0 })

  // Find the current window state
  const windowState = windows.find(w => w.id === id)

  useEffect(() => {
    if (windowState) {
      setPosition(windowState.position)
    }
  }, [windowState])

  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: id
  })

  const handleFocus = () => {
    focusWindow(id)
  }

  // Calculate final position
  const finalPosition = transform
    ? {
        x: position.x + transform.x,
        y: position.y + transform.y
      }
    : position

  const isFocused = focusedWindow === id
  const zIndex = windowState?.zIndex || 1

  const windowStyle: React.CSSProperties = {
    position: 'absolute',
    left: `${finalPosition.x}px`,
    top: `${finalPosition.y}px`,
    zIndex: zIndex,
    opacity: windowState?.isMinimized ? 0 : 1,
    pointerEvents: windowState?.isMinimized ? 'none' : 'auto',
    ...style
  }

  return (
    <div
      ref={setNodeRef}
      className={`window ${isFocused ? 'focused' : ''} ${className}`}
      style={windowStyle}
      onMouseDown={handleFocus}
      onTouchStart={handleFocus}
      {...attributes}
      {...listeners}
    >
      {children}
    </div>
  )
}
