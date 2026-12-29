export const GLOBE_FRAMES = 225
// Frames per second of the original animation
export const START_SPEED = 50
export const MAX_SPEED = START_SPEED * 4
const FRICTION = START_SPEED / 20

export interface Spin {
  frame: number
  speed: number
}

export const rotate = (frame: number, delta: number) =>
  (((frame + delta) % GLOBE_FRAMES) + GLOBE_FRAMES) % GLOBE_FRAMES

export const clampSpeed = (speed: number) => Math.max(-MAX_SPEED, Math.min(speed, MAX_SPEED))

export const stepSpin = ({ frame, speed }: Spin, seconds: number): Spin => ({
  frame: rotate(frame, speed * seconds),
  speed: Math.sign(speed) * Math.max(0, Math.abs(speed) - FRICTION * seconds),
})
