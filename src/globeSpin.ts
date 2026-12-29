// Radians per second, one turn in 4.5s
export const START_SPEED = (2 * Math.PI) / 4.5
export const MAX_SPEED = START_SPEED * 4
// Friction stops the globe, and drag brakes fast spins harder
const FRICTION = 0.044
const DRAG = 0.2
const RADIUS_PX = 80

/** Turn around the screen's horizontal (x) and vertical (y) axes */
export interface Turn {
  x: number
  y: number
}

export const speedOf = ({ x, y }: Turn) => Math.hypot(x, y)

const scale = ({ x, y }: Turn, factor: number): Turn => ({ x: x * factor, y: y * factor })

// Dragging down turns around the horizontal axis, dragging right around the vertical one
export const fromDrag = (dx: number, dy: number): Turn => ({ x: dy / RADIUS_PX, y: dx / RADIUS_PX })

export const clampSpin = (spin: Turn) => scale(spin, Math.min(1, MAX_SPEED / (speedOf(spin) || 1)))

export const slowDown = (spin: Turn, seconds: number) => {
  const speed = speedOf(spin)
  return speed ? scale(spin, Math.max(0, speed - (FRICTION + DRAG * speed) * seconds) / speed) : spin
}
