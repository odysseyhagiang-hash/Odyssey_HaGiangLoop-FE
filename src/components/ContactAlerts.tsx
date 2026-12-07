import { useEffect, useRef, useState } from 'react';
import { ApiError, fetchServerContacts } from '../lib/api';
import type { ContactSubmission } from '../lib/storage';

const preference = 'odyssey-contact-alerts-on';
const checkpoint = 'odyssey-contact-alerts-latest';
function read(key: string) {
  try { return sessionStorage.getItem(key) || ''; } catch { return ''; }
}
function store(key: string, value: string) {
  try { sessionStorage.setItem(key, value); } catch { /* Storage may be disabled. */ }
}

function ring(audio: AudioContext) {
  if (audio.state !== 'running') return;
  const tone = audio.createOscillator();
  const gain = audio.createGain();
  const start = audio.currentTime;
  tone.frequency.setValueAtTime(760, start);
  tone.frequency.setValueAtTime(960, start + 0.15);
  gain.gain.setValueAtTime(0.001, start);
  gain.gain.exponentialRampToValueAtTime(0.13, start + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, start + 0.48);
  tone.connect(gain).connect(audio.destination);
  tone.onended = () => { tone.disconnect(); gain.disconnect(); };
  tone.start(start);
  tone.stop(start + 0.5);
}

export function ContactAlerts({ onRefresh, onOpen }: {
  onRefresh: (contacts: ContactSubmission[]) => void;
  onOpen: () => void;
}) {
  const [enabled, setEnabled] = useState(() => read(preference) === '1');
  const [soundReady, setSoundReady] = useState(false);
  const [permission, setPermission] = useState(() => 'Notification' in window ? Notification.permission : 'denied');
  const [status, setStatus] = useState('');
  const [count, setCount] = useState(0);
  const [windowMessage, setWindowMessage] = useState('');
  const testTimer = useRef(0);
  const audio = useRef<AudioContext | null>(null);
  const open = useRef(onOpen);
  open.current = onOpen;

  function showContactWindow(total: number, test = false) {
    const popup = window.open('', 'odysseyStaffContactAlert', 'popup=yes,width=470,height=260');
    if (!popup) {
      setWindowMessage('Allow pop-ups for this site in Brave, then test again.');
      return false;
    }
    const doc = popup.document;
    doc.title = test ? 'Odyssey · Contact alert test' : 'Odyssey · New enquiry';
    doc.documentElement.lang = 'en';
    const title = doc.createElement('h1');
    title.textContent = test ? 'Contact alert test' : total === 1 ? 'New contact enquiry' : total + ' new contact enquiries';
    const note = doc.createElement('p');
    note.textContent = test ? 'This is a test from Odyssey Admin.' : 'A guest has contacted Odyssey.';
    const view = doc.createElement('button');
    view.textContent = test ? 'Close test' : 'View contacts';
    view.style.cssText = 'padding:10px 16px;background:#07513e;color:white;border:0;border-radius:6px;cursor:pointer';
    view.onclick = () => { if (!test) { window.focus(); open.current(); setCount(0); } popup.close(); };
    doc.body.style.cssText = 'font:16px system-ui;padding:22px;color:#123c32;background:#fafaf6';
    doc.body.replaceChildren(title, note, view);
    popup.focus();
    setWindowMessage('');
    return true;
  }

  function enable() {
    if (!audio.current || audio.current.state === 'closed') audio.current = new AudioContext();
    const context = audio.current;
    context.onstatechange = () => setSoundReady(context.state === 'running');
    void context.resume().then(() => { setSoundReady(context.state === 'running'); ring(context); }).catch(() => setSoundReady(false));
    if ('Notification' in window && Notification.permission === 'default') {
      void Notification.requestPermission().then(setPermission).catch(() => {});
    }
    store(preference, '1');
    if (!enabled) setStatus('Connecting…');
    setEnabled(true);
  }

  useEffect(() => () => { void audio.current?.close().catch(() => {}); }, []);

  useEffect(() => {
    if (!enabled) return;
    let timer = 0;
    let previous: Set<string> | undefined;
    let latest = read(checkpoint);
    const controller = new AbortController();
    let notification: Notification | undefined;
    async function poll() {
      try {
        const rows = await fetchServerContacts(controller.signal);
        if (controller.signal.aborted) return;
        onRefresh(rows);
        // MongoDB ObjectIds break ties between records created in the same millisecond.
        const key = (row: ContactSubmission) => new Date(row.date).toISOString() + '/' + row.id;
        const fresh = rows.filter(row => row.status === 'new' &&
          (previous ? !previous.has(row.id) && (!latest || key(row) >= latest) : !!latest && key(row) > latest));
        // Remember IDs which disappear from the first page after a deletion or re-sort.
        previous ??= new Set();
        rows.forEach(row => previous!.add(row.id));
        for (const row of rows) if (key(row) > latest) latest = key(row);
        store(checkpoint, latest || '0');
        setStatus('Listening while this admin tab is open.');
        if (fresh.length) {
          setCount(n => n + fresh.length);
          if (audio.current) ring(audio.current);
          if (!showContactWindow(fresh.length) && 'Notification' in window && Notification.permission === 'granted') {
            notification?.close();
            notification = new Notification('Odyssey · New contact enquiry', {
              body: 'Open Admin to read the message.', tag: 'odyssey-contact'
            });
            notification.onclick = () => { window.focus(); open.current(); setCount(0); notification?.close(); };
          }
        }
      } catch (error) {
        if (controller.signal.aborted) return;
        if (error instanceof ApiError && [401, 403].includes(error.status)) {
          setStatus('Sign in again to receive contact alerts.');
          setEnabled(false);
          return;
        }
        setStatus('Unable to check contacts. Retrying…');
      }
      if (!controller.signal.aborted) timer = window.setTimeout(poll, 20000);
    }
    void poll();
    return () => { controller.abort(); window.clearTimeout(timer); window.clearTimeout(testTimer.current); notification?.close(); };
  }, [enabled, onRefresh]);

  return <div className="mb-4 flex flex-wrap items-center gap-3 text-sm">
    <button type="button" className="rounded border px-3 py-2" aria-pressed={enabled}
      onClick={() => { if (enabled) { store(preference, ''); store(checkpoint, ''); setEnabled(false); setCount(0); setStatus(''); } else enable(); }}>
      {enabled ? 'Turn off contact alerts' : 'Enable contact alerts & sound'}
    </button>
    {enabled && <>
      <button type="button" className="rounded border px-3 py-2" onClick={enable}>
        {soundReady ? 'Test sound' : 'Enable sound'}
      </button>
      <button type="button" className="rounded border px-3 py-2" onClick={() => {
        window.clearTimeout(testTimer.current);
        setWindowMessage('Switch to another tab. The test window will open in 6 seconds.');
        testTimer.current = window.setTimeout(() => { if (audio.current) ring(audio.current); showContactWindow(1, true); }, 6000);
      }}>Test popup window</button>
      <span role="status">{windowMessage}</span>
      <span>{permission === 'granted' ? 'Desktop notifications allowed.' : 'Desktop notifications need browser permission.'}</span>
    </>}
    <span role="status">{status}</span>
    {count > 0 && <aside role="alert" className="fixed bottom-20 right-4 z-50 max-w-xs rounded-lg border bg-white p-4 text-ink shadow-lg">
      <strong>{count} new contact {count === 1 ? 'enquiry' : 'enquiries'}</strong>
      <div className="mt-2 flex gap-4">
        <button type="button" onClick={() => { open.current(); setCount(0); }}>View contacts</button>
        <button type="button" onClick={() => setCount(0)}>Dismiss</button>
      </div>
    </aside>}
  </div>;
}
