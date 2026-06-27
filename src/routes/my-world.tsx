import { createFileRoute } from '@tanstack/react-router'
import { MyWorldWindow } from '../components/windows/MyWorldWindow'

export const Route = createFileRoute('/my-world')({
  component: MyWorldPage,
})

function MyWorldPage() {
  return (
    <div style={{ width: '100%', height: '100vh', position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <MyWorldWindow />
    </div>
  )
}
