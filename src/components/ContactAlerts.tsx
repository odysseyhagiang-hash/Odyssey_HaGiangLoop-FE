import { useEffect, useRef, useState } from 'react';
import { ApiError, fetchServerContacts } from '../lib/api';
import type { ContactSubmission } from '../lib/storage';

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
  const [enabled, setEnabled] = useState(false);
  const [status, setStatus] = useState('');
  const [count, setCount] = useState(0);
  const audio = useRef<AudioContext | null>(null);
  const open = useRef(onOpen);
  open.current = onOpen;

  function enable() {
    if (!audio.current || audio.current.state === 'closed') audio.current = new AudioContext();
    const context = audio.current;
    void context.resume().then(() => ring(context)).catch(() => setStatus('Check browser sound permissions.'));
    if ('Notification' in window && Notification.permission === 'default') {
      void Notification.requestPermission().catch(() => {});
    }
    setStatus('Connecting…');
    setEnabled(true);
  }

  useEffect(() => () => { void audio.current?.close().catch(() => {}); }, []);

  useEffect(() => {
    if (!enabled) return;
    let timer = 0;
    let previous: Set<string> | undefined;
    const controller = new AbortController();
    let notification: Notification | undefined;
    async function poll() {
      try {
        const rows = await fetchServerContacts(controller.signal);
        if (controller.signal.aborted) return;
        onRefresh(rows);
        const fresh = previous ? rows.filter(row => !previous!.has(row.id) && row.status === 'new') : [];
        // Remember IDs which disappear from the first page after a deletion or re-sort.
        previous ??= new Set();
        rows.forEach(row => previous!.add(row.id));
        setStatus('Listening while this admin tab is open.');
        if (fresh.length) {
          setCount(n => n + fresh.length);
          if (audio.current) ring(audio.current);
          if ('Notification' in window && Notification.permission === 'granted') {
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
    return () => { controller.abort(); window.clearTimeout(timer); notification?.close(); };
  }, [enabled, onRefresh]);

  return <div className="mb-4 flex flex-wrap items-center gap-3 text-sm">
    <button type="button" className="rounded border px-3 py-2" aria-pressed={enabled}
      onClick={() => { if (enabled) { setEnabled(false); setCount(0); setStatus(''); } else enable(); }}>
      {enabled ? 'Turn off contact alerts' : 'Enable contact alerts & sound'}
    </button>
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
