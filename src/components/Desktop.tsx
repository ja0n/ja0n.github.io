import { ReactNode, useEffect, useRef } from 'react'
import { useSettings } from '../contexts/SettingsContext'
import { startRipples } from '../ripples'
import { DesktopIcons } from './DesktopIcons'
import { Taskbar } from './Taskbar'
import { DailyRoutineWindow } from './windows/DailyRoutineWindow'
import { DemoWindow } from './windows/DemoWindow'
import { FunExeWindow } from './windows/FunExeWindow'
import { FunWizardWindow } from './windows/FunWizardWindow'
import { MyWorldWindow } from './windows/MyWorldWindow'
import { RotatingGlobeWindow } from './windows/RotatingGlobeWindow'
import { SoulFlameWindow } from './windows/SoulFlameWindow'
import { VibeCheckWindow } from './windows/VibeCheckWindow'
import { WirerWindow } from './windows/WirerWindow'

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
        <VibeCheckWindow />
        <FunExeWindow />
        <FunWizardWindow />
        <DailyRoutineWindow />
        <RotatingGlobeWindow />
        <SoulFlameWindow />
        <DemoWindow id="plotter" name="plotter.js" url="https://ja0n.github.io/plotter.js/" />
        <WirerWindow />
        {children}
      </main>
      <Taskbar />
    </div>
  )
}
