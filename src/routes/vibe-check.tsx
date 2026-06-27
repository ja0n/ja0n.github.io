import { createFileRoute } from '@tanstack/react-router'
import { VibeCheckWindow } from '../components/windows/VibeCheckWindow'

export const Route = createFileRoute('/vibe-check')({
  component: VibeCheckPage,
})

function VibeCheckPage() {
  return (
    <div style={{ width: '100%', height: '100vh', position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <VibeCheckWindow />
    </div>
  )
}
