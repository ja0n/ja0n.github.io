import { useRef } from 'react';
import { useParams } from '@tanstack/react-router';
import { DraggableWindow } from '../../components/DraggableWindow';
import { WindowLink } from '../../components/WindowLink';
import { getPostBySlug } from '../utils/postLoader';
import '../styles.css';

export const BlogPostWindow = () => {
  const { slug } = useParams({ strict: false });

  // Opening another window changes the URL; keep showing the post that was being read
  const lastSlug = useRef(slug);
  if (slug) lastSlug.current = slug;
  const post = getPostBySlug(lastSlug.current ?? '');

  if (!post) {
    return (
      <DraggableWindow id="post" title="Post not found">
        <div className="window-body">
          <p>There is no post at this address. <WindowLink id="blog">See all posts</WindowLink></p>
        </div>
      </DraggableWindow>
    );
  }

  return (
    <DraggableWindow id="post" title={post.title}>
      {/* Remounts the scroll container so each post starts at the top */}
      <div key={post.slug} className="window-body">
        <article className="document blog-post">
          <h1>{post.title}</h1>
          <p className="blog-meta">
            <time>{post.date}</time>
            <span>{post.readingTime} min read</span>
            <span>{post.tags.map(tag => `#${tag}`).join(' ')}</span>
          </p>
          <div dangerouslySetInnerHTML={{ __html: post.content }} />
          <p><WindowLink id="blog">All posts</WindowLink></p>
        </article>
      </div>
    </DraggableWindow>
  );
};
