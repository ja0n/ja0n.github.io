import { ReactNode, useEffect, useRef } from 'react'
import { BlogListWindow } from '../blog/components/BlogListWindow'
import { BlogPostWindow } from '../blog/components/BlogPostWindow'
import { useSettings } from '../contexts/SettingsContext'
import { startRipples } from '../ripples'
import { DesktopIcons } from './DesktopIcons'
import { Taskbar } from './Taskbar'
import { DailyRoutineWindow } from './windows/DailyRoutineWindow'
import { FunExeWindow } from './windows/FunExeWindow'
import { FunWizardWindow } from './windows/FunWizardWindow'
import { MyWorldWindow } from './windows/MyWorldWindow'
import { RotatingGlobeWindow } from './windows/RotatingGlobeWindow'
import { VibeCheckWindow } from './windows/VibeCheckWindow'

export const Desktop = ({ children }: { children: ReactNode }) => {
  const { settings } = useSettings()
  const wallpaperRef = useRef<HTMLDivElement>(null)
  const hasRipples = settings.ripples && settings.wallpaper === 'bliss'

  useEffect(() => {
    if (hasRipples && wallpaperRef.current) return startRipples(wallpaperRef.current)
  }, [hasRipples])

  return (
    <div className="desktop">
      <div ref={wallpaperRef} className={`wallpaper ${settings.wallpaper}`} />
      <main className="desktop-area">
        <DesktopIcons />
        <MyWorldWindow />
        <BlogListWindow />
        <BlogPostWindow />
        <VibeCheckWindow />
        <FunExeWindow />
        <FunWizardWindow />
        <DailyRoutineWindow />
        <RotatingGlobeWindow />
        {children}
      </main>
      <Taskbar />
    </div>
  )
}
