import { useParams } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { getPostBySlug } from '../utils/postLoader';
import type { BlogPost } from '../types';
import { Link } from '@tanstack/react-router';
import '../styles.css';

export const BlogPostContent = () => {
  const { slug } = useParams({ from: '/posts/$slug' });
  const [post, setPost] = useState<BlogPost | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (slug) {
      getPostBySlug(slug).then(setPost).finally(() => setIsLoading(false));
    }
  }, [slug]);

  if (isLoading) return <div className="blog-loading">Loading...</div>;
  if (!post) return <div className="blog-error">Post not found</div>;

  return (
    <article className="blog-post">
      <Link to="/blog" className="blog-back-link">← Back to Blog</Link>

      <header className="blog-post-header">
        <h1>{post.title}</h1>
        <div className="blog-meta">
          <time>{post.date}</time>
          <span>By {post.author}</span>
          <span>{post.readingTime} min read</span>
        </div>
        {post.tags.length > 0 && (
          <div className="blog-tags">
            {post.tags.map(tag => `#${tag}`).join(' ')}
          </div>
        )}
      </header>

      <div
        className="blog-content"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
    </article>
  );
};