import { getAllPosts, getPostBySlug } from '../utils/postLoader';
import { BlogSidebar } from './BlogSidebar';
import '../styles.css';

/** Shows the newest post when there is no slug. */
export const BlogPage = ({ slug }: { slug?: string }) => {
  const post = slug ? getPostBySlug(slug) : getAllPosts()[0];
  const emptyTitle = slug ? 'Post not found' : 'No posts yet';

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
                <div dangerouslySetInnerHTML={{ __html: post.content }} />
              </>
            ) : (
              slug && <p>There is no post at this address. Pick one from the list.</p>
            )}
          </article>
        </div>
      </main>
    </div>
  );
};
