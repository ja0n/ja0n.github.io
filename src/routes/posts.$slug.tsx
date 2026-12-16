import { useEffect } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { useWindowManager } from '../contexts/WindowManagerContext'

export const Route = createFileRoute('/posts/$slug')({
  component: OpenPost,
})

function OpenPost() {
  const { slug } = Route.useParams()
  const { dispatch } = useWindowManager()

  useEffect(() => dispatch({ type: 'open', id: 'post' }), [slug, dispatch])

  return null
}
