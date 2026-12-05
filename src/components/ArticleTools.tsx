import { useState } from 'react';
import { enableArticleTools, outline, readFaq, updateContents, writeFaq, type FaqEntry } from '../lib/articleTools';

const button = 'rounded-lg border border-ink/20 bg-white px-3 py-2 text-xs font-semibold text-forest-900 hover:bg-forest-50 focus-visible:outline focus-visible:outline-2';
const field = 'mt-1 w-full rounded-lg border border-ink/20 bg-white p-2 text-sm text-ink';
export function ArticleTools({ body, onChange, insertLink }: { body: string; onChange: (body: string) => void; insertLink: (label: string, href: string) => void }) {
  const [entries, setEntries] = useState<FaqEntry[] | null>(null);
  const [linkOpen, setLinkOpen] = useState(false);
  const [label, setLabel] = useState('');
  const [href, setHref] = useState('');
  const [error, setError] = useState('');
  const faq = readFaq(body);
  const saveFaq = () => {
    if (!entries || entries.some(e => !e.question.trim() || !e.answer.trim())) { setError('Điền đủ câu hỏi và câu trả lời trước khi áp dụng.'); return; }
    const base = faq ? body : `${body.trimEnd()}\n\n## Frequently asked questions\n\n`;
    onChange(writeFaq(base, entries)); setEntries(null); setError('');
  };
  return <section className="my-3 rounded-xl border border-forest-900/15 bg-forest-50/40 p-3" aria-label="Công cụ bài viết">
    <div className="flex flex-wrap gap-2">
      <button type="button" className={button} disabled={!outline(body).some(h => h.depth >= 2 && h.depth <= 3)} onClick={() => onChange(updateContents(body))}>Tạo / cập nhật mục lục</button>
      <button type="button" className={button} onClick={() => { setEntries(faq?.entries.map(e => ({ ...e })) ?? [{ prefix: '', question: '', answer: '' }]); setError(''); }}>Chỉnh sửa FAQ{faq ? ` (${faq.entries.length})` : ''}</button>
      <button type="button" className={button} onClick={() => { setLinkOpen(!linkOpen); setError(''); }}>Chèn liên kết đậm nghiêng</button>
    </div>
    <p className="mt-2 text-xs text-ink-muted">Mục lục lấy từ H2/H3. FAQ và mục lục được lưu cùng nội dung; xem kết quả ở Preview trước khi xuất bản.</p>
    {linkOpen && <div className="mt-3 grid gap-2 sm:grid-cols-2">
      <label className="text-xs">Tên liên kết<input className={field} value={label} onChange={e => setLabel(e.target.value)} /></label>
      <label className="text-xs">Địa chỉ liên kết<input className={field} type="url" value={href} placeholder="https://…" onChange={e => setHref(e.target.value)} /></label>
      <button type="button" className={button} onClick={() => {
        try { const url = new URL(href); if (!['http:', 'https:'].includes(url.protocol) || !label.trim()) throw new Error(); }
        catch { setError('Nhập tên và địa chỉ bắt đầu bằng https:// hoặc http://.'); return; }
        insertLink(label.replace(/[\[\]*_`]/g, ''), href.replace(/\(/g, '%28').replace(/\)/g, '%29'));
        setLinkOpen(false); setHref(''); setLabel(''); setError('');
      }}>Chèn vào nội dung</button>
    </div>}
    {entries && <div className="mt-3 space-y-3" role="group" aria-label="Soạn FAQ">
      <p className="text-sm font-bold">Câu hỏi thường gặp — {entries.length} câu</p>
      {entries.map((entry, index) => <fieldset key={index} className="rounded-lg border border-ink/15 bg-white p-3">
        <legend className="px-1 text-xs font-semibold">FAQ {index + 1}</legend>
        <label className="block text-xs">Câu hỏi {index + 1}<input className={field} value={entry.question} onChange={e => setEntries(entries.map((item, i) => i === index ? { ...item, question: e.target.value } : item))} /></label>
        <label className="mt-2 block text-xs">Trả lời {index + 1}<textarea className={field} rows={3} value={entry.answer} onChange={e => setEntries(entries.map((item, i) => i === index ? { ...item, answer: e.target.value } : item))} /></label>
        <button type="button" className="mt-2 text-xs text-red-700 underline" onClick={() => setEntries(entries.filter((_, i) => i !== index))}>Bỏ câu {index + 1}</button>
      </fieldset>)}
      <div className="flex flex-wrap gap-2">
        <button type="button" className={button} onClick={() => {
          const sectionNumber = faq?.heading.text.match(/^(\d+)\./)?.[1];
          const max = Math.max(0, ...entries.map(e => Number(e.prefix.match(/\.(\d+)\./)?.[1] ?? 0)));
          setEntries([...entries, { prefix: sectionNumber ? `${sectionNumber}.${max + 1}. ` : '', question: '', answer: '' }]);
        }}>Thêm câu hỏi</button>
        <button type="button" className={button} onClick={saveFaq}>Áp dụng FAQ vào bài</button>
        <button type="button" className={button} onClick={() => { setEntries(null); setError(''); }}>Hủy sửa FAQ</button>
      </div>
    </div>}
    {error && <p role="alert" className="mt-2 text-xs text-red-700">{error}</p>}
    <button type="button" className="mt-2 text-xs text-forest-700 underline" onClick={() => onChange(enableArticleTools(body))}>Dùng kiểu hiển thị mục lục và FAQ cho bài này</button>
  </section>;
}
