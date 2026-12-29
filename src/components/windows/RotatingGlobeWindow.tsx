import { KeyboardEvent, PointerEvent, useCallback, useEffect, useRef, useState } from 'react'
import earth from '../../../assets/earth_retro.webp'
import { useWindowManager } from '../../contexts/WindowManagerContext'
import { clampSpin, fromDrag, MAX_SPEED, slowDown, speedOf, START_SPEED, Turn } from '../../globeSpin'
import { DraggableWindow } from '../DraggableWindow'

const SIZE = 165
const KEY_STEPS: Record<string, [number, number]> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
}

const createGlobe = async (element: HTMLElement) => {
  const { default: Globe } = await import('globe.gl')
  const globe = new Globe(element, { animateIn: false, rendererConfig: { antialias: true, alpha: true } })
  const draw = () => globe.renderer().render(globe.scene(), globe.camera())

  let earthObject: any

  globe
    .width(SIZE)
    .height(SIZE)
    .backgroundColor('rgba(0,0,0,0)')
    .showAtmosphere(false)
    .enablePointerInteraction(false)
    .pointOfView({ lat: 0, lng: 0, altitude: 1.4 })
    .onGlobeReady(() => {
      // Frames are drawn only when the globe turns
      globe.pauseAnimation()
      // globe.gl adds its own object to the scene late, so it is only there by now
      earthObject = globe.scene().children.find((child: { type: string }) => child.type === 'Group')
      draw()
    })
    .globeImageUrl(earth)
  globe.controls().enabled = false

  return {
    turn(by: Turn) {
      const angle = speedOf(by)
      if (!angle || !earthObject) return false
      earthObject.rotateOnWorldAxis(earthObject.up.clone().set(by.x, by.y, 0).normalize(), angle)
      draw()
      return true
    },
    destroy() {
      const renderer = globe.renderer()
      globe._destructor()
      renderer.dispose()
      // Browsers allow only a few WebGL contexts, and the window can be reopened many times
      renderer.forceContextLoss()
      element.replaceChildren()
    },
  }
}

const Globe = () => {
  const { windows } = useWindowManager()
  const isMinimized = windows.find(w => w.id === 'rotating-globe')!.isMinimized
  const elementRef = useRef<HTMLDivElement>(null)
  const globeRef = useRef<Awaited<ReturnType<typeof createGlobe>>>()
  const [initialSpin] = useState<Turn>(() => ({
    x: 0,
    y: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : START_SPEED,
  }))
  const spinRef = useRef(initialSpin)
  const [speed, setSpeed] = useState(() => speedOf(initialSpin))
  const [isHeld, setIsHeld] = useState(false)
  const [isUnavailable, setIsUnavailable] = useState(false)
  const last = useRef({ x: 0, y: 0, time: 0, spin: { x: 0, y: 0 } })
  const isSpinning = speed !== 0 && !isHeld && !isMinimized

  const setSpin = useCallback((spin: Turn) => {
    spinRef.current = spin
    setSpeed(speedOf(spin))
  }, [])

  useEffect(() => {
    let isCancelled = false
    createGlobe(elementRef.current!).then(
      globe => {
        if (isCancelled) globe.destroy()
        else globeRef.current = globe
      },
      error => {
        console.warn('The 3D globe is unavailable.', error)
        if (!isCancelled) setIsUnavailable(true)
      },
    )
    return () => {
      isCancelled = true
      globeRef.current?.destroy()
      globeRef.current = undefined
    }
  }, [])

  useEffect(() => {
    if (!isSpinning) return
    let previous = performance.now()
    let request = requestAnimationFrame(function tick(now) {
      // A background tab pauses frames, so one step must not cover the whole absence
      const seconds = Math.max(0, Math.min(now - previous, 100)) / 1000
      previous = now
      const { x, y } = spinRef.current
      // Loading the globe does not use up the spin
      if (globeRef.current?.turn({ x: x * seconds, y: y * seconds })) setSpin(slowDown(spinRef.current, seconds))
      request = requestAnimationFrame(tick)
    })
    return () => cancelAnimationFrame(request)
  }, [isSpinning, setSpin])

  const grab = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    last.current = { x: e.clientX, y: e.clientY, time: e.timeStamp, spin: { x: 0, y: 0 } }
    setIsHeld(true)
  }

  const drag = (e: PointerEvent) => {
    if (!isHeld) return
    const by = fromDrag(e.clientX - last.current.x, e.clientY - last.current.y)
    const seconds = Math.max(1, e.timeStamp - last.current.time) / 1000
    last.current = { x: e.clientX, y: e.clientY, time: e.timeStamp, spin: { x: by.x / seconds, y: by.y / seconds } }
    globeRef.current?.turn(by)
  }

  const release = (e: PointerEvent) => {
    if (!isHeld) return
    // Holding still before letting go is not a flick
    const isFlick = e.timeStamp - last.current.time <= 100
    setSpin(isFlick ? clampSpin(last.current.spin) : { x: 0, y: 0 })
    setIsHeld(false)
  }

  const nudge = (e: KeyboardEvent) => {
    const step = KEY_STEPS[e.key]
    if (!step) return
    e.preventDefault()
    setSpin({ x: step[1] * START_SPEED, y: step[0] * START_SPEED })
  }

  // The square root keeps slow spins visible on a bar that also has to fit the hardest flick
  const strength = Math.round(Math.sqrt(speed / MAX_SPEED) * 100)
  const status =
    speed === 0 ? 'It stopped. Give it a spin!' : speed < START_SPEED / 2 ? "It's slowing down.." : "Ok let's try that.."

  return (
    <div className="window-body">
      <p aria-live="polite">{status}</p>
      {isUnavailable && <p className="globe">This browser cannot draw the 3D globe.</p>}
      <div
        ref={elementRef}
        className="globe"
        hidden={isUnavailable}
        role="img"
        aria-label="Rotating globe, arrow keys spin it"
        tabIndex={0}
        onKeyDown={nudge}
        onPointerDown={grab}
        onPointerMove={drag}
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
        <button type="button" onClick={() => setSpin({ x: 0, y: START_SPEED })}>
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
