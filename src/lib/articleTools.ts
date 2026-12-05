import { unified } from 'unified';
import remarkParse from 'remark-parse';
import type { Root, Heading } from 'mdast';

export const ARTICLE_TOOLS_MARKER = '[odyssey-article-tools]: # "v1"';
export const enableArticleTools = (body: string) => body.includes(ARTICLE_TOOLS_MARKER) ? body : `${ARTICLE_TOOLS_MARKER}\n\n${body}`;
type TextNode = { type: string; value?: string; children?: TextNode[] };
export const nodeText = (node: TextNode): string => node.value ?? node.children?.map(nodeText).join('') ?? '';
const normalized = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').toLowerCase();
export const isContents = (text: string) => /^(contents|table of contents|muc luc)$/i.test(normalized(text).trim());
export const isFaq = (text: string) => /^(?:\d+\.\s*)?(?:faq\b|frequently asked questions\b|cau hoi thuong gap\b)/i.test(normalized(text));
export function headingId(text: string, used: Map<string, number>) {
  const number = text.match(/^(\d+(?:\.\d+)*)\.?(?:\s|$)/)?.[1];
  const base = number ? `section-${number.replace(/\./g, '-')}` : normalized(text).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'heading';
  let id = base;
  let count = 1;
  while (used.has(id)) id = `${base}-${++count}`;
  used.set(id, 1);
  return id;
}
export function outline(body: string) {
  const tree = unified().use(remarkParse).parse(body) as Root;
  const used = new Map<string, number>();
  return tree.children.filter((node): node is Heading => node.type === 'heading').map(node => ({
    text: nodeText(node), depth: node.depth, id: headingId(nodeText(node), used),
    start: node.position!.start.offset!, end: node.position!.end.offset!,
  }));
}
const escapeLabel = (text: string) => text.replace(/([\\\[\]*_`])/g, '\\$1');
export function updateContents(input: string) {
  const body = enableArticleTools(input);
  const headings = outline(body);
  const toc = headings.find(h => h.depth === 2 && isContents(h.text));
  const entries = headings.filter(h => h.depth >= 2 && h.depth <= 3 && !isContents(h.text) && normalized(h.text) !== 'at a glance');
  if (!entries.length) return body;
  const contents = '## Contents\n\n' + entries.map(h => h.depth === 2 ? `**[${escapeLabel(h.text)}](#${h.id})**` : `- [${escapeLabel(h.text)}](#${h.id})`).join('\n\n') + '\n\n';
  if (toc) {
    const end = headings.find(h => h.start > toc.start && h.depth <= 2)?.start ?? body.length;
    return body.slice(0, toc.start) + contents + body.slice(end);
  }
  const first = entries[0].start;
  return body.slice(0, first) + contents + body.slice(first);
}
export type FaqEntry = { prefix: string; question: string; answer: string };
export function readFaq(body: string) {
  const headings = outline(body);
  const heading = headings.find(h => h.depth === 2 && isFaq(h.text));
  if (!heading) return null;
  const end = headings.find(h => h.start > heading.start && h.depth <= 2)?.start ?? body.length;
  const questions = headings.filter(h => h.start > heading.start && h.start < end && h.depth === 3);
  const introEnd = questions[0]?.start ?? end;
  return { heading, end, intro: body.slice(heading.end, introEnd), entries: questions.map((h, i) => {
    const prefix = h.text.match(/^(\d+(?:\.\d+)*\.\s*)/)?.[1] ?? '';
    return { prefix, question: h.text.slice(prefix.length), answer: body.slice(h.end, questions[i + 1]?.start ?? end).trim() };
  }) };
}
export function writeFaq(body: string, entries: FaqEntry[]) {
  const faq = readFaq(body);
  if (!faq) return body;
  const section = `## ${faq.heading.text}\n${faq.intro.trim() ? '\n' + faq.intro.trim() + '\n' : ''}\n` + entries.map(item => `### ${item.prefix}${item.question}\n\n${item.answer}\n\n`).join('');
  const updated = enableArticleTools(body.slice(0, faq.heading.start) + section + body.slice(faq.end));
  return outline(updated).some(h => isContents(h.text)) ? updateContents(updated) : updated;
}
