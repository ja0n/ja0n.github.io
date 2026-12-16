export interface MarkdownDocument {
  frontmatter: Record<string, any>;
  content: string;
  readingTime: number;
}

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
  content: string;  // Processed HTML content
  readingTime: number;
}
