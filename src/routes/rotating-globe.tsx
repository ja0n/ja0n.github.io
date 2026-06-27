import { createFileRoute } from '@tanstack/react-router'
import { RotatingGlobeWindow } from '../components/windows/RotatingGlobeWindow'

export const Route = createFileRoute('/rotating-globe')({
  component: RotatingGlobePage,
})

function RotatingGlobePage() {
  return (
    <div style={{ width: '100%', height: '100vh', position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <RotatingGlobeWindow />
    </div>
  )
}
