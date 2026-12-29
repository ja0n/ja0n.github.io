import { Link } from '@tanstack/react-router';
import { getAllPosts } from '../utils/postLoader';
import { groupPostsByMonth } from '../utils/groupPosts';
import { useViewport } from '../../viewport';

const years = groupPostsByMonth(getAllPosts());

export const BlogSidebar = ({ currentSlug }: { currentSlug?: string }) => {
  const { isMobile } = useViewport();
  const tree = (
    <ul className="tree-view">
      {years.map(({ year, months }) => (
        <li key={year}>
          <details open>
            <summary>{year}</summary>
            <ul>
              {months.map(({ month, posts }) => (
                <li key={month}>
                  <details open>
                    <summary>{month}</summary>
                    <ul>
                      {posts.map(({ slug, title }) => (
                        <li key={slug}>
                          <Link
                            to="/posts/$slug"
                            params={{ slug }}
                            aria-current={slug === currentSlug ? 'page' : undefined}
                          >
                            {title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                </li>
              ))}
            </ul>
          </details>
        </li>
      ))}
    </ul>
  );

  return (
    <nav className="window blog-sidebar" aria-label="Blog">
      <div className="title-bar">
        <div className="title-bar-text">Blog</div>
      </div>
      <div className="window-body">
        <Link to="/" className="link-button">Back to Website</Link>
        {isMobile ? (
          // The key closes the list again once a post is picked
          <details key={currentSlug}>
            <summary className="link-button">All posts</summary>
            {tree}
          </details>
        ) : (
          tree
        )}
      </div>
    </nav>
  );
};
