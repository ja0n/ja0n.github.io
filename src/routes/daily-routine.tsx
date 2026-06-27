import { createFileRoute } from '@tanstack/react-router'
import { DailyRoutineWindow } from '../components/windows/DailyRoutineWindow'

export const Route = createFileRoute('/daily-routine')({
  component: DailyRoutinePage,
})

function DailyRoutinePage() {
  return (
    <div style={{ width: '100%', height: '100vh', position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <DailyRoutineWindow />
    </div>
  )
}
