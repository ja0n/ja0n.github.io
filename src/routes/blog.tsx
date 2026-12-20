import { createFileRoute } from '@tanstack/react-router'
import { BlogPage } from '../blog/components/BlogPage'

export const Route = createFileRoute('/blog')({
  component: () => <BlogPage />,
})
