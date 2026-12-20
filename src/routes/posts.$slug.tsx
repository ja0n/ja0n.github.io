import { createFileRoute } from '@tanstack/react-router'
import { BlogPage } from '../blog/components/BlogPage'

export const Route = createFileRoute('/posts/$slug')({
  component: () => <BlogPage slug={Route.useParams().slug} />,
})
