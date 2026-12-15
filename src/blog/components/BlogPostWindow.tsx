import { DraggableWindow } from '../../components/DraggableWindow';
import { useParams } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { getPostBySlug } from '../utils/postLoader';
import type { BlogPost } from '../types';
import { Link } from '@tanstack/react-router';
import '../styles.css';

export const BlogPostWindow = () => {
  const { slug } = useParams({ from: '/posts/$slug' });
  const [post, setPost] = useState<BlogPost | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (slug) {
      getPostBySlug(slug).then(setPost).finally(() => setIsLoading(false));
    }
  }, [slug]);

  if (isLoading) {
    return (
      <div className="window" style={{ width: '600px', position: 'absolute', left: '150px', top: '50px' }}>
        <div className="title-bar">
          <div className="title-bar-text">Loading...</div>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="window" style={{ width: '600px', position: 'absolute', left: '150px', top: '50px' }}>
        <div className="title-bar">
          <div className="title-bar-text">Post Not Found</div>
        </div>
        <div className="window-body">
          <p>The requested blog post could not be found.</p>
          <Link to="/blog" style={{ color: 'inherit' }}>← Back to Blog</Link>
        </div>
      </div>
    );
  }

  return (
    <DraggableWindow id={`blog-${post.slug}`} style={{ width: '700px' }}>
      <div className="title-bar">
        <div className="title-bar-text">{post.title}</div>
        <div className="title-bar-controls">
          <button aria-label="Minimize"></button>
          <button aria-label="Maximize"></button>
          <button aria-label="Close"></button>
        </div>
      </div>
      <div className="window-body" style={{ maxHeight: '80vh', overflowY: 'auto' }}>
        <div className="blog-post">
          <div className="blog-post-header">
            <h1>{post.title}</h1>
            <div className="blog-meta">
              <span>By {post.author}</span>
              <span>{post.date}</span>
              <span>{post.readingTime} min read</span>
            </div>
            <div className="blog-tags">
              {post.tags.map(tag => `#${tag}`).join(' ')}
            </div>
          </div>
          <div
            className="blog-content"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </div>
      </div>
    </DraggableWindow>
  );
};
