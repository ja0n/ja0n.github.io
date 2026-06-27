import { createFileRoute } from '@tanstack/react-router'
import { FunWizardWindow } from '../components/windows/FunWizardWindow'

export const Route = createFileRoute('/fun-wizard')({
  component: FunWizardPage,
})

function FunWizardPage() {
  return (
    <div style={{ width: '100%', height: '100vh', position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <FunWizardWindow />
    </div>
  )
}
