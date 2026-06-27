import { createFileRoute } from '@tanstack/react-router'
import { FunExeWindow } from '../components/windows/FunExeWindow'

export const Route = createFileRoute('/fun-exe')({
  component: FunExePage,
})

function FunExePage() {
  return (
    <div style={{ width: '100%', height: '100vh', position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <FunExeWindow />
    </div>
  )
}
