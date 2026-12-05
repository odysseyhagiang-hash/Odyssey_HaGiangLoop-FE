import { useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import type { Root, Element, ElementContent } from 'hast';
import { headingId, isContents, isFaq, nodeText } from '../lib/articleTools';
import { blogImageOnError } from '../lib/utils';
import './article-markdown.css';
import { imageFormat, remarkArticleFormatting } from '../lib/articleFormatting';

function rehypeArticle() {
  return (tree: Root) => {
    const nodes = tree.children;
    const used = new Map<string, number>();
    for (const node of nodes) {
      if (node.type === 'element' && /^h[1-6]$/.test(node.tagName)) {
        if (node.tagName === 'h1') node.tagName = 'h2';
        node.properties.id = headingId(nodeText(node), used);
        node.properties.tabIndex = -1;
      }
    }
    const result: Root['children'] = [];
    let inFaq = false;
    let firstFaq = true;
    for (let i = 0; i < nodes.length; i++) {
      const node = nodes[i];
      if (node.type === 'element' && node.tagName === 'h2') {
        inFaq = isFaq(nodeText(node));
        firstFaq = true;
        if (isContents(nodeText(node))) {
          let end = i + 1;
          while (end < nodes.length && !(nodes[end].type === 'element' && /^h[12]$/.test((nodes[end] as Element).tagName))) end++;
          result.push(node, { type: 'element', tagName: 'nav', properties: { 'aria-label': 'Article contents' }, children: nodes.slice(i + 1, end) as ElementContent[] });
          i = end - 1;
          continue;
        }
      }
      if (inFaq && node.type === 'element' && node.tagName === 'h3') {
        let end = i + 1;
        while (end < nodes.length && !(nodes[end].type === 'element' && /^h[1-3]$/.test((nodes[end] as Element).tagName))) end++;
        result.push({ type: 'element', tagName: 'details', properties: { className: ['article-faq'], open: firstFaq }, children: [
          { type: 'element', tagName: 'summary', properties: {}, children: [node, { type: 'element', tagName: 'span', properties: { className: ['faq-icon'], 'aria-hidden': true }, children: [] }] },
          ...nodes.slice(i + 1, end) as ElementContent[],
        ] });
        firstFaq = false;
        i = end - 1;
      } else result.push(node);
    }
    tree.children = result;
  };
}

export function ArticleMarkdown({ body, preview = false }: { body: string; preview?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const moveTo = (hash: string) => {
    let id: string;
    try { id = decodeURIComponent(hash.replace(/^#/, '')); } catch { return false; }
    const target = Array.from(root.current?.querySelectorAll<HTMLElement>('[id]') ?? []).find(el => el.id === id);
    if (!target) return false;
    const details = target.closest('details');
    if (details) details.open = true;
    target.scrollIntoView({ block: 'start' });
    target.focus({ preventScroll: true });
    return true;
  };
  useEffect(() => {
    if (preview) return;
    const handleHash = () => moveTo(window.location.hash);
    const frame = requestAnimationFrame(handleHash);
    window.addEventListener('hashchange', handleHash);
    window.addEventListener('popstate', handleHash);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('hashchange', handleHash); window.removeEventListener('popstate', handleHash); };
  }, [body, preview]);
  return <div ref={root} className={`article-markdown ${preview ? 'article-preview' : ''}`} onClick={event => {
    const anchor = (event.target as HTMLElement).closest('a');
    const href = anchor?.getAttribute('href');
    if (!href?.startsWith('#') || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (moveTo(href)) { event.preventDefault(); if (!preview && window.location.hash !== href) history.pushState(null, '', href); }
  }}>
    <ReactMarkdown skipHtml remarkPlugins={[remarkArticleFormatting]} rehypePlugins={[rehypeArticle]} components={{
      p: ({ children, className }) => <div className={`article-paragraph ${className || ''}`}>{children}</div>,
      img: ({ src, alt, title }) => { const format = imageFormat(title); return <figure className={`article-image-${format.align}`} style={{ width: format.width }}><img src={src} alt={alt || ''} onError={blogImageOnError(src || alt || '')} />{alt && <figcaption>{alt}</figcaption>}</figure>; },
    }}>{body}</ReactMarkdown>
  </div>;
}
