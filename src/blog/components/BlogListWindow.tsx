import { DraggableWindow } from '../../components/DraggableWindow';
import { useEffect, useState } from 'react';
import { getAllPosts } from '../utils/postLoader';
import type { BlogPostMetadata } from '../types';
import { BlogCard } from './BlogCard';
import '../styles.css';

export const BlogListWindow = () => {
  const [posts, setPosts] = useState<BlogPostMetadata[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getAllPosts().then(setPosts).finally(() => setIsLoading(false));
  }, []);

  return (
    <DraggableWindow id="blog-list" style={{ width: '500px' }}>
      <div className="title-bar">
        <div className="title-bar-text"><i className="hn hn-notebook" /> My Blog</div>
        <div className="title-bar-controls">
          <button aria-label="Minimize"></button>
          <button aria-label="Maximize"></button>
          <button aria-label="Close"></button>
        </div>
      </div>
      <div className="window-body" style={{ maxHeight: '70vh', overflowY: 'auto' }}>
        {isLoading ? (
          <p>Loading posts...</p>
        ) : posts.length === 0 ? (
          <p>No posts yet. Check back soon!</p>
        ) : (
          <div className="blog-list">
            {posts.map(post => <BlogCard key={post.slug} post={post} />)}
          </div>
        )}
      </div>
    </DraggableWindow>
  );
};
