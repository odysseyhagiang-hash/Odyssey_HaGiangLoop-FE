import { useState, type RefObject } from 'react';
import { formatSelection, type Alignment } from '../lib/articleFormatting';

export function ArticleFormatting({ body, onChange, textarea }: { body: string; onChange: (value: string) => void; textarea: RefObject<HTMLTextAreaElement> }) {
  const [width, setWidth] = useState('auto');
  const [error, setError] = useState('');
  const apply = (alignment: Alignment, image: boolean) => {
    const input = textarea.current;
    if (!input) return;
    try {
      onChange(formatSelection(body, input.selectionStart, input.selectionEnd, alignment, width, image));
      setError('');
    } catch (err) { setError((err as Error).message); }
  };
  return <div className="rounded-2xl border border-ink/10 bg-canvas p-3 text-xs space-y-2">
    <p className="font-semibold">Select a paragraph, or place the cursor in an image paragraph.</p>
    <div className="flex flex-wrap items-center gap-2"><span>Text:</span>{(['left', 'center', 'right', 'justify'] as Alignment[]).map(a => <button key={a} type="button" onMouseDown={e => e.preventDefault()} onClick={() => apply(a, false)} className="rounded-lg border bg-white px-3 py-2" aria-label={'Align text ' + a}>{a}</button>)}</div>
    <div className="flex flex-wrap items-center gap-2"><span>Image:</span>{(['left', 'center', 'right'] as Alignment[]).map(a => <button key={a} type="button" onMouseDown={e => e.preventDefault()} onClick={() => apply(a, true)} className="rounded-lg border bg-white px-3 py-2" aria-label={'Align image ' + a}>{a}</button>)}<select aria-label="Image width" value={width} onChange={e => setWidth(e.target.value)} className="rounded-lg border px-2 py-2"><option value="auto">Natural width</option>{['25', '50', '75', '100'].map(n => <option key={n} value={n}>{n}% of article</option>)}</select></div>
    {error && <p role="alert" className="text-red-700">{error}</p>}
  </div>;
}
