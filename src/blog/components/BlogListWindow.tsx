import { Link } from '@tanstack/react-router';
import { DraggableWindow } from '../../components/DraggableWindow';
import { useWindowManager } from '../../contexts/WindowManagerContext';
import { getAllPosts } from '../utils/postLoader';
import '../styles.css';

export const BlogListWindow = () => {
  const { dispatch } = useWindowManager();
  const posts = getAllPosts();

  return (
    <DraggableWindow id="blog">
      <div className="window-body">
        {posts.length === 0 && <p>No posts yet.</p>}
        <ul className="document blog-list">
          {posts.map(post => (
            <li key={post.slug}>
              <h2>
                <Link
                  to="/posts/$slug"
                  params={{ slug: post.slug }}
                  onClick={() => dispatch({ type: 'open', id: 'post' })}
                >
                  {post.title}
                </Link>
              </h2>
              <p>{post.excerpt}</p>
              <p className="blog-meta">
                <time>{post.date}</time>
                <span>{post.readingTime} min read</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </DraggableWindow>
  );
};
