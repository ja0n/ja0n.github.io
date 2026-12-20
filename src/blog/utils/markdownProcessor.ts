import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeRaw from 'rehype-raw';
import rehypeHighlight from 'rehype-highlight';
import rehypeStringify from 'rehype-stringify';
import matter from 'gray-matter';
import type { Root } from 'mdast';
import type { MarkdownDocument } from '../types';

/** Adds Run buttons to `sketch=step|full` code fences. `sketch=part` only joins later steps. */
const remarkSketches = () => (tree: Root) => {
  tree.children = tree.children.flatMap(node => {
    const kind = node.type === 'code' && node.meta?.match(/^sketch=(part|step|full)$/)?.[1];
    if (!kind) return [node];
    node.data = { hProperties: { dataSketch: kind } };
    if (kind === 'part') return [node];
    return [{ type: 'html', value: '<button type="button" class="run-sketch">Run</button>' }, node];
  });
};

export async function processMarkdown(content: string): Promise<MarkdownDocument> {
  const { data, content: markdownContent } = matter(content);

  const processedContent = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkSketches)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeRaw)
    .use(rehypeHighlight)
    .use(rehypeStringify)
    .process(markdownContent);

  return {
    frontmatter: data,
    content: String(processedContent),
    readingTime: calculateReadingTime(markdownContent)
  };
}

function calculateReadingTime(content: string): number {
  const wordsPerMinute = 200;
  const words = content.trim().split(/\s+/).length;
  return Math.ceil(words / wordsPerMinute);
}
