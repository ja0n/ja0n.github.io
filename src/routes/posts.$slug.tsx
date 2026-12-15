import { createFileRoute } from '@tanstack/react-router';
import { BlogPostContent } from '../blog/components/BlogPostContent';

export const Route = createFileRoute('/posts/$slug')({
  component: BlogPostPage,
});

function BlogPostPage() {
  return (
    <div className="blog-post-page">
      <div className="blog-post-container">
        <BlogPostContent />
      </div>
    </div>
  );
}
