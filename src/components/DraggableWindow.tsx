import { ReactNode, useRef } from 'react'
import Draggable from 'react-draggable'
import type { DraggableData, DraggableEvent } from 'react-draggable'
import { useWindowManager } from '../contexts/WindowManagerContext'

interface DraggableWindowProps {
  id: string
  children: ReactNode
  className?: string
  style?: React.CSSProperties
}

// :D
const DraggableComponent = Draggable as any


export const DraggableWindow = ({ id, children, className = '', style }: DraggableWindowProps) => {
  const { windows, focusedWindow, focusWindow, updatePosition } = useWindowManager()
  const nodeRef = useRef<HTMLDivElement>(null)

  const windowState = windows.find(w => w.id === id)

  const position = windowState?.position || { x: 0, y: 0 }
  const isFocused = focusedWindow === id
  const zIndex = windowState?.zIndex || 1

  const handleFocus = () => {
     focusWindow(id)
  }

  const handleDrag = (_e: DraggableEvent, data: DraggableData) => {
    updatePosition(id, { x: data.x, y: data.y })
  }

  // Separate title bar from other children
  const { titleBarChild, otherChildren } = (Array.isArray(children) ? children : [children])
    .reduce<{ titleBarChild: any; otherChildren: any[] }>(
      (acc, child: any) => {
        if (child?.type === 'div' && child?.props?.className?.includes('title-bar'))
          acc.titleBarChild = child
        else
          acc.otherChildren.push(child)
        return acc
      },
      { titleBarChild: undefined, otherChildren: [] }
    )

  const windowStyle: React.CSSProperties = {
    position: 'absolute',
    zIndex: zIndex,
    opacity: windowState?.isMinimized ? 0 : 1,
    pointerEvents: windowState?.isMinimized ? 'none' : 'auto',
    ...style
  }

  return (
    <DraggableComponent
      nodeRef={nodeRef}
      position={position}
      onDrag={handleDrag}
      onStop={handleDrag}
      handle=".title-bar"
      bounds="parent"
    >
      <div
        ref={nodeRef}
        className={`window ${isFocused ? 'focused' : ''} ${className}`}
        style={windowStyle}
        onMouseDown={handleFocus}
        onTouchStart={handleFocus}
      >
        {titleBarChild}
        {otherChildren}
      </div>
    </DraggableComponent>
  )
}
