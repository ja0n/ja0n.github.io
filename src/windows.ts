export interface WindowDef {
  id: string
  title: string
  icon: string
  width?: number
  /** Fractions of the viewport, so the layout holds at any desktop size */
  defaultPosition: { x: number; y: number }
  openByDefault?: boolean
}

export const windowDefs: WindowDef[] = [
  { id: 'my-world', title: 'My World', icon: 'hn-user', width: 480, defaultPosition: { x: 0.09, y: 0.06 }, openByDefault: true },
  { id: 'vibe-check', title: 'Vibe Check', icon: 'hn-badge-check', width: 210, defaultPosition: { x: 0.475, y: 0.1 }, openByDefault: true },
  { id: 'fun-exe', title: 'fun.exe', icon: 'hn-play', defaultPosition: { x: 0.67, y: 0.06 }, openByDefault: true },
  { id: 'fun-wizard', title: 'Fun Wizard', icon: 'hn-sparkles', defaultPosition: { x: 0.74, y: 0.5 } },
  { id: 'daily-routine', title: 'Daily Routine', icon: 'hn-clipboard', width: 320, defaultPosition: { x: 0.42, y: 0.3 } },
  { id: 'rotating-globe', title: 'Idk Maybe A Rotating Globe?', icon: 'hn-globe', defaultPosition: { x: 0.52, y: 0.48 }, openByDefault: true },
  { id: 'soul-flame', title: 'Soul Flame', icon: 'hn-fire', width: 520, defaultPosition: { x: 0.3, y: 0.08 } },
  { id: 'plotter', title: 'plotter.js', icon: 'hn-chart-line', width: 800, defaultPosition: { x: 0.2, y: 0.04 } },
  { id: 'wirer-demos', title: 'Wirer', icon: 'hn-chart-network', width: 1240, defaultPosition: { x: 0.06, y: 0.03 } },
]
