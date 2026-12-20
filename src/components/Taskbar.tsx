import { useEffect, useRef, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { useWindowManager } from '../contexts/WindowManagerContext'
import { windowDefs } from '../windows'
import { WindowLink } from './WindowLink'

const formatTime = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

const Clock = () => {
  const [time, setTime] = useState(formatTime)

  useEffect(() => {
    const timer = setInterval(() => setTime(formatTime()), 1000)
    return () => clearInterval(timer)
  }, [])

  return <time className="taskbar-clock status-field-border">{time}</time>
}

const StartMenu = () => {
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isOpen) return
    const onPointerDown = (e: PointerEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) setIsOpen(false)
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setIsOpen(false)
      buttonRef.current?.focus()
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen])

  return (
    <div ref={containerRef}>
      <button
        ref={buttonRef}
        type="button"
        className={`start-button ${isOpen ? 'pressed' : ''}`}
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
      >
        <img src="/favicon.svg" alt="" width="16" height="16" /> Start
      </button>
      {isOpen && (
        <nav className="start-menu window" aria-label="Start menu">
          <div className="start-menu-banner" aria-hidden>0blivion</div>
          <div className="start-menu-items">
            {windowDefs.map(({ id, icon, title }) => (
              <WindowLink key={id} id={id} onClick={() => setIsOpen(false)}>
                <i className={`hn ${icon}`} aria-hidden /> {title}
              </WindowLink>
            ))}
            <hr />
            <Link to="/blog">
              <i className="hn hn-notebook" aria-hidden /> Blog
            </Link>
            <a href="https://github.com/ja0n">
              <i className="hn hn-github" aria-hidden /> GitHub
            </a>
          </div>
        </nav>
      )}
    </div>
  )
}

export const Taskbar = () => {
  const { windows, focusedId, dispatch } = useWindowManager()

  return (
    <footer className="taskbar">
      <StartMenu />
      <div className="taskbar-windows">
        {windows.filter(w => w.isOpen).map(({ id }) => {
          const { icon, title } = windowDefs.find(w => w.id === id)!
          const isFocused = focusedId === id
          return (
            <button
              key={id}
              type="button"
              className={isFocused ? 'pressed' : ''}
              aria-pressed={isFocused}
              title={title}
              onClick={() => dispatch({ type: isFocused ? 'minimize' : 'open', id })}
            >
              <i className={`hn ${icon}`} aria-hidden /> <span>{title}</span>
            </button>
          )
        })}
      </div>
      <Clock />
    </footer>
  )
}
