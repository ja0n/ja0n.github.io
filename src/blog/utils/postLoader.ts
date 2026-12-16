import type { BlogPost, MarkdownDocument } from '../types';

const postModules = import.meta.glob<MarkdownDocument>('../posts/*.md', {
  eager: true,
  import: 'default'
});

const posts: BlogPost[] = Object.entries(postModules)
  .map(([path, { frontmatter, content, readingTime }]) => ({
    slug: path.split('/').pop()!.replace('.md', ''),
    title: frontmatter.title,
    // Unquoted YAML dates arrive as full ISO timestamps
    date: String(frontmatter.date).slice(0, 10),
    excerpt: frontmatter.excerpt,
    tags: frontmatter.tags || [],
    content,
    readingTime
  }))
  .sort((a, b) => b.date.localeCompare(a.date));

export const getAllPosts = () => posts;

export const getPostBySlug = (slug: string) => posts.find(post => post.slug === slug);
