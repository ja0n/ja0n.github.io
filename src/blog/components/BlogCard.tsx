import { Link } from '@tanstack/react-router';
import type { BlogPostMetadata } from '../types';
import '../styles.css';

interface BlogCardProps {
  post: BlogPostMetadata;
}

export const BlogCard = ({ post }: BlogCardProps) => {
  return (
    <div className="blog-card">
      <div className="blog-card-title">{post.title}</div>
      <div className="blog-card-excerpt">{post.excerpt}</div>
      <div className="blog-card-meta">
        <span>{post.date}</span>
        <span>{post.readingTime} min read</span>
      </div>
      <div className="blog-card-tags">
        {post.tags.map(tag => `#${tag}`).join(' ')}
      </div>
      <Link to="/posts/$slug" params={{ slug: post.slug }} className="blog-card-link">
        Read More →
      </Link>
    </div>
  );
};
