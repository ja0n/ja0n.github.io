import { PointerEvent, useEffect, useRef, useState } from 'react'
import sprite from '../../../assets/globe_sprite.webp'
import { clampSpeed, GLOBE_FRAMES, rotate, START_SPEED, stepSpin } from '../../globeSpin'
import { DraggableWindow } from '../DraggableWindow'

const SIZE = 165
const COLUMNS = 15
// Keeps the middle of the globe under the finger
const FRAMES_PER_PIXEL = GLOBE_FRAMES / (Math.PI * SIZE)

const Globe = () => {
  const [spin, setSpin] = useState(() => ({
    frame: 0,
    speed: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : START_SPEED,
  }))
  const [isHeld, setIsHeld] = useState(false)
  const last = useRef({ x: 0, time: 0, speed: 0 })
  const isSpinning = spin.speed !== 0 && !isHeld

  useEffect(() => {
    if (!isSpinning) return
    let previous = performance.now()
    let request = requestAnimationFrame(function tick(now) {
      // A background tab pauses frames, so one step must not cover the whole absence
      const seconds = Math.max(0, Math.min(now - previous, 100)) / 1000
      previous = now
      setSpin(s => stepSpin(s, seconds))
      request = requestAnimationFrame(tick)
    })
    return () => cancelAnimationFrame(request)
  }, [isSpinning])

  const grab = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    last.current = { x: e.clientX, time: e.timeStamp, speed: 0 }
    setIsHeld(true)
  }

  const turn = (e: PointerEvent) => {
    if (!isHeld) return
    const { x, time } = last.current
    const frames = (e.clientX - x) * FRAMES_PER_PIXEL
    const speed = (frames / Math.max(1, e.timeStamp - time)) * 1000
    last.current = { x: e.clientX, time: e.timeStamp, speed }
    setSpin(s => ({ ...s, frame: rotate(s.frame, frames) }))
  }

  const release = (e: PointerEvent) => {
    if (!isHeld) return
    // Holding still before letting go is not a flick
    const speed = e.timeStamp - last.current.time > 100 ? 0 : clampSpeed(last.current.speed)
    setSpin(s => ({ ...s, speed }))
    setIsHeld(false)
  }

  const frame = Math.floor(spin.frame)
  const strength = Math.min(100, Math.round((Math.abs(spin.speed) / START_SPEED) * 100))
  const status =
    strength === 0 ? 'It stopped. Give it a spin!' : strength < 50 ? "It's slowing down.." : "Ok let's try that.."

  return (
    <div className="window-body">
      <p aria-live="polite">{status}</p>
      <div
        className="globe"
        role="img"
        aria-label="Rotating globe"
        style={{
          backgroundImage: `url(${sprite})`,
          backgroundPosition: `${-(frame % COLUMNS) * SIZE}px ${-Math.floor(frame / COLUMNS) * SIZE}px`,
        }}
        onPointerDown={grab}
        onPointerMove={turn}
        onPointerUp={release}
        onPointerCancel={release}
      />
      <div className="globe-spin">
        Spin
        <div className="progress-indicator" role="progressbar" aria-label="Spin" aria-valuenow={strength}>
          <span className="progress-indicator-bar" style={{ width: `${strength}%` }} />
        </div>
      </div>
      <section className="field-row actions">
        <button type="button" onClick={() => setSpin(s => ({ ...s, speed: START_SPEED }))}>
          Spin
        </button>
      </section>
    </div>
  )
}

export const RotatingGlobeWindow = () => {
  return (
    <DraggableWindow id="rotating-globe">
      <Globe />
    </DraggableWindow>
  )
}
