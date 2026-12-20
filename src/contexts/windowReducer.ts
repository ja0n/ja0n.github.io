export interface WindowState {
  id: string
  position: { x: number; y: number }
  zIndex: number
  isOpen: boolean
  isMinimized: boolean
  isMaximized: boolean
  opensMaximized: boolean
}

export type WindowAction =
  | { type: 'open' | 'close' | 'minimize' | 'toggleMaximize' | 'focus'; id: string }
  | { type: 'move'; id: string; position: { x: number; y: number } }

export function windowReducer(state: WindowState[], action: WindowAction): WindowState[] {
  const update = (changes: (w: WindowState) => Partial<WindowState>) =>
    state.map(w => (w.id === action.id ? { ...w, ...changes(w) } : w))
  const top = Math.max(0, ...state.map(w => w.zIndex)) + 1

  switch (action.type) {
    case 'open':
      return update(() => ({ isOpen: true, isMinimized: false, zIndex: top }))
    case 'focus':
      return getFocusedId(state) === action.id ? state : update(() => ({ zIndex: top }))
    case 'close':
      return update(w => ({ isOpen: false, isMinimized: false, isMaximized: w.opensMaximized }))
    case 'minimize':
      return update(() => ({ isMinimized: true }))
    case 'toggleMaximize':
      return update(w => ({ isMaximized: !w.isMaximized, zIndex: top }))
    case 'move':
      return update(() => ({ position: action.position }))
  }
}

export function getFocusedId(state: WindowState[]): string | null {
  const visible = state.filter(w => w.isOpen && !w.isMinimized)
  return visible.sort((a, b) => b.zIndex - a.zIndex)[0]?.id ?? null
}
