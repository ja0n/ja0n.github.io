import { createFileRoute } from '@tanstack/react-router';
import { BlogList } from '../blog/components/BlogList';

export const Route = createFileRoute('/blog')({
  component: BlogPage,
});

function BlogPage() {
  return (
    <div className="blog-page">
      <div className="blog-container">
        <header className="blog-header">
          <h1><i className="hn hn-notebook" /> My Blog</h1>
          <p>Thoughts, ideas, and experiments</p>
        </header>
        <BlogList />
      </div>
    </div>
  );
}
