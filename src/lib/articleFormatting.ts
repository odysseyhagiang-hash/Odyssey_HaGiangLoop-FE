import { ARTICLE_TOOLS_MARKER } from './articleTools';
import type { Root, RootContent } from 'mdast';
import { unified } from 'unified';
import remarkParse from 'remark-parse';

export type Alignment = 'left' | 'center' | 'right' | 'justify';
const marker = /^odyssey-align-(left|center|right|justify)$/;
export function remarkArticleFormatting() {
  return (tree: Root) => {
    const visit = (parent: { children: RootContent[] }) => {
      for (let i = 0; i < parent.children.length; i++) {
        const node = parent.children[i];
        if (node.type === 'definition' && node.url === '#' && node.title === 'v1') {
          const match = marker.exec(node.identifier);
          const next = parent.children[i + 1];
          if (match && next && ['paragraph', 'heading', 'blockquote', 'list'].includes(next.type)) {
            next.data = { ...next.data, hProperties: { ...next.data?.hProperties, className: ['odyssey-align-' + match[1]] } };
          }
        }
        if ('children' in node) visit(node as { children: RootContent[] });
      }
    };
    visit(tree);
  };
}
export function imageFormat(title?: string | null) {
  const match = /^odyssey:align=(left|center|right);width=(25|50|75|100|auto)$/.exec(title || '');
  return { align: match?.[1] || 'center', width: match && match[2] !== 'auto' ? match[2] + '%' : undefined };
}
export function formatSelection(body: string, start: number, end: number, align: Alignment, imageWidth = 'auto', image = false) {
  // Expand a partial text selection to whole paragraphs, leaving other blocks alone.
  const from = body.lastIndexOf('\n\n', Math.max(0, start - 1)) + 2;
  let blockStart = from === 1 ? 0 : from;
  const previousMarker = /\[odyssey-align-(left|center|right|justify)\]: # "v1"\n\n$/.exec(body.slice(0, blockStart));
  if (previousMarker) blockStart = previousMarker.index;
  const boundary = body.indexOf('\n\n', Math.max(start, end));
  const blockEnd = boundary === -1 ? body.length : boundary;
  let selected = body.slice(blockStart, blockEnd);
  if (image) {
    if (!['left', 'center', 'right'].includes(align) || !['auto', '25', '50', '75', '100'].includes(imageWidth)) throw new Error('Choose a valid image alignment and width.');
    const images: { start: number; end: number; alt: string; url: string }[] = [];
    const scan = (node: Root | RootContent) => {
      if (node.type === 'image' && node.position?.start.offset !== undefined && node.position.end.offset !== undefined) images.push({ start: node.position.start.offset, end: node.position.end.offset, alt: node.alt || '', url: node.url });
      if ('children' in node) for (const child of node.children) scan(child as RootContent);
    };
    scan(unified().use(remarkParse).parse(selected));
    if (!images.length) throw new Error('Place the cursor in an image paragraph first.');
    for (const item of images.reverse()) {
      const alt = item.alt.replace(/[\\\[\]]/g, '\\$&');
      const src = item.url.replace(/[()\s"]/g, c => '%' + c.charCodeAt(0).toString(16).toUpperCase());
      selected = selected.slice(0, item.start) + `![${alt}](${src} "odyssey:align=${align};width=${imageWidth}")` + selected.slice(item.end);
    }
  } else {
    selected = selected.replace(/^\[odyssey-align-(left|center|right|justify)\]: # "v1"\s*\n*/gm, '');
    selected = selected.split(/\n\s*\n/).map(block => /^!\[/.test(block.trim()) || !block.trim() ? block : `[odyssey-align-${align}]: # "v1"\n\n${block}`).join('\n\n');
  }
  const updated = body.slice(0, blockStart) + selected + body.slice(blockEnd);
  return updated.includes(ARTICLE_TOOLS_MARKER) ? updated : ARTICLE_TOOLS_MARKER + '\n\n' + updated;
}
