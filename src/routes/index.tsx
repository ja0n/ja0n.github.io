import { createFileRoute } from '@tanstack/react-router'
import { VibeCheckWindow } from '../components/windows/VibeCheckWindow'
import { FunWizardWindow } from '../components/windows/FunWizardWindow'
import { FunExeWindow } from '../components/windows/FunExeWindow'
import { DailyRoutineWindow } from '../components/windows/DailyRoutineWindow'
import { MyWorldWindow } from '../components/windows/MyWorldWindow'
import { RotatingGlobeWindow } from '../components/windows/RotatingGlobeWindow'
import { BlogList } from '../blog/components/BlogList'
import { Navigation } from '../components/Navigation'

export const Route = createFileRoute('/')({
  component: Index,
})

function Index() {
  return (
    <div style={{ width: '100%', height: '100vh', position: 'relative' }}>
      <Navigation />
      <VibeCheckWindow />
      <FunWizardWindow />
      <FunExeWindow />
      <DailyRoutineWindow />
      <MyWorldWindow />
      <RotatingGlobeWindow />
      <BlogList />
    </div>
  )
}
