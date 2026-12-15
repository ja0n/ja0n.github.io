import { useEffect, useState } from 'react';
import { getAllPosts } from '../utils/postLoader';
import type { BlogPostMetadata } from '../types';
import { BlogCard } from './BlogCard';
import '../styles.css';

export const BlogList = () => {
  const [posts, setPosts] = useState<BlogPostMetadata[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getAllPosts().then(setPosts).finally(() => setIsLoading(false));
  }, []);

  return (
    <div className="blog-list">
      {isLoading ? (
        <p className="blog-loading">Loading posts...</p>
      ) : posts.length === 0 ? (
        <p className="blog-empty">No posts yet. Check back soon!</p>
      ) : (
        posts.map(post => <BlogCard key={post.slug} post={post} />)
      )}
    </div>
  );
};
