import { useEffect, useState, type MouseEvent } from 'react';
import { Link } from '@tanstack/react-router';
import { useViewport } from '../../viewport';
import { getAllPosts, getPostBySlug } from '../utils/postLoader';
import { sketchCode } from '../utils/sketch';
import { BlogSidebar } from './BlogSidebar';
import { SketchWindow } from './SketchWindow';
import '../styles.css';

const ScrollBar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const update = () => setIsScrolled(window.scrollY > 200);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  if (!isScrolled) return null;

  return (
    <nav className="blog-bar" aria-label="Page">
      <button type="button" onClick={() => window.scrollTo({ top: 0 })}>Go to Top</button>
      <Link to="/" className="link-button">Back to Website</Link>
    </nav>
  );
};

/** Shows the newest post when there is no slug. */
export const BlogPage = ({ slug }: { slug?: string }) => {
  const post = slug ? getPostBySlug(slug) : getAllPosts()[0];
  const { isMobile } = useViewport();
  const emptyTitle = slug ? 'Post not found' : 'No posts yet';
  const [sketch, setSketch] = useState<{ code: string; run: number } | null>(null);

  useEffect(() => setSketch(null), [post?.slug]);

  // The Run buttons are inside the post's HTML, so clicks are caught on its wrapper
  const runSketch = (event: MouseEvent<HTMLElement>) => {
    const button = (event.target as HTMLElement).closest('.run-sketch');
    if (!button) return;
    const blocks = [...event.currentTarget.querySelectorAll<HTMLElement>('code[data-sketch]')];
    const index = blocks.findIndex(block => block.parentElement === button.nextElementSibling);
    const code = sketchCode(blocks.map(block => ({ kind: block.dataset.sketch, code: block.textContent ?? '' })), index);
    setSketch(previous => ({ code, run: (previous?.run ?? 0) + 1 }));
  };

  return (
    <div className="blog-page">
      <BlogSidebar currentSlug={post?.slug} />
      <main className="window">
        <div className="title-bar">
          <div className="title-bar-text">{post?.title ?? emptyTitle}</div>
        </div>
        <div className="window-body">
          <article className="document blog-post">
            <h1>{post?.title ?? emptyTitle}</h1>
            {post ? (
              <>
                <p className="blog-meta">
                  <time>{post.date}</time>
                  <span>{post.readingTime} min read</span>
                  <span>{post.tags.map(tag => `#${tag}`).join(' ')}</span>
                </p>
                <div onClick={runSketch} dangerouslySetInnerHTML={{ __html: post.content }} />
              </>
            ) : (
              slug && <p>There is no post at this address. Pick one from the list.</p>
            )}
          </article>
        </div>
      </main>
      {sketch && (
        <aside className="blog-widgets">
          <SketchWindow key={sketch.run} code={sketch.code} onClose={() => setSketch(null)} />
        </aside>
      )}
      {isMobile && <ScrollBar />}
    </div>
  );
};
