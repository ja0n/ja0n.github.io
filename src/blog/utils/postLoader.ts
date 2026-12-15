import { processMarkdown, calculateReadingTime } from './markdownProcessor';
import type { BlogPost, BlogPostMetadata } from '../types';

const postModules = import.meta.glob('../posts/*.md', {
  query: '?raw',
  import: 'default'
});

export async function getAllPosts(): Promise<BlogPostMetadata[]> {
  const posts: BlogPostMetadata[] = [];

  for (const path in postModules) {
    const content = await postModules[path]() as string;
    const { frontmatter, content: markdownContent } = await processMarkdown(content);
    const slug = path.split('/').pop()?.replace('.md', '') || '';

    posts.push({
      slug,
      title: frontmatter.title,
      date: frontmatter.date,
      excerpt: frontmatter.excerpt,
      tags: frontmatter.tags || [],
      author: frontmatter.author || 'ja0n',
      readingTime: calculateReadingTime(markdownContent)
    });
  }

  return posts.sort((a, b) =>
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  try {
    const content = await postModules[`../posts/${slug}.md`]?.() as string;
    if (!content) return null;

    const { frontmatter, content: processedContent } = await processMarkdown(content);

    return {
      slug,
      title: frontmatter.title,
      date: frontmatter.date,
      excerpt: frontmatter.excerpt,
      tags: frontmatter.tags || [],
      author: frontmatter.author || 'ja0n',
      content: processedContent,
      readingTime: calculateReadingTime(content)
    };
  } catch {
    return null;
  }
}
