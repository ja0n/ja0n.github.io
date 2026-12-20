import { useEffect } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { NotFound } from '../components/NotFound'
import { useWindowManager } from '../contexts/WindowManagerContext'
import { windowDefs } from '../windows'

export const Route = createFileRoute('/$windowId')({
  validateSearch: (search: Record<string, unknown>): { tab?: string } =>
    typeof search.tab === 'string' ? { tab: search.tab } : {},
  component: OpenWindow,
})

function OpenWindow() {
  const { windowId } = Route.useParams()
  const { dispatch } = useWindowManager()

  const isKnown = windowDefs.some(w => w.id === windowId)
  useEffect(() => {
    if (isKnown) dispatch({ type: 'open', id: windowId })
  }, [isKnown, windowId, dispatch])

  return isKnown ? null : <NotFound />
}
