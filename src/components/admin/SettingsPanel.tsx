import { useEffect, useState } from 'react';
import { ExternalLinkIcon, Loader2Icon, SparklesIcon } from 'lucide-react';
import { apiGetSiteSettings, apiUpdateSiteSettings } from '../../lib/api';
import { setSiteSettingsCache } from '../../hooks/useSiteSettings';
import { cn } from '../../lib/utils';

/** CRM → Settings: công tắc bật/tắt giao diện Tết cho trang chủ. */
export function SettingsPanel() {
  const [tetOn, setTetOn] = useState<boolean | null>(null); // null = đang tải
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [savedAt, setSavedAt] = useState<Date | null>(null);

  useEffect(() => {
    let alive = true;
    apiGetSiteSettings().then((s) => {
      if (!alive) return;
      if (s) setTetOn(s.tetThemeEnabled);
      else {
        setTetOn(false);
        setError('Could not load settings from the server. Check the connection and reload.');
      }
    });
    return () => {
      alive = false;
    };
  }, []);

  const toggleTet = async () => {
    if (tetOn === null || saving) return;
    const next = !tetOn;
    setTetOn(next); // optimistic
    setSaving(true);
    setError(null);
    try {
      const saved = await apiUpdateSiteSettings({ tetThemeEnabled: next });
      setTetOn(saved.tetThemeEnabled);
      setSiteSettingsCache(saved);
      setSavedAt(new Date());
    } catch (e) {
      setTetOn(!next);
      setError(e instanceof Error ? e.message : 'Unable to save. Please retry.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="font-display text-2xl font-normal">Site Settings</h2>
        <p className="text-xs text-ink-muted mt-0.5">Seasonal themes and other switches for the public website.</p>
      </div>

      <section className="max-w-2xl rounded-3xl border border-ink/[0.06] bg-white p-6 shadow-soft sm:p-8">
        <div className="flex items-start justify-between gap-6">
          <div className="flex items-start gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-red-700/15 bg-red-50 text-red-700">
              <SparklesIcon className="h-5 w-5" />
            </span>
            <div>
              <h3 id="tet-theme-label" className="font-display text-lg leading-snug">Tết theme (homepage)</h3>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                Lunar New Year decorations on the homepage: lanterns, peach &amp; apricot blossoms, gold card frames and a
                crimson FAQ section. Other pages are not affected. Visitors see the change on their next page load.
              </p>
              <a
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-forest-500 hover:text-forest-700"
              >
                Open homepage <ExternalLinkIcon className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={tetOn === true}
            aria-labelledby="tet-theme-label"
            disabled={tetOn === null || saving}
            onClick={toggleTet}
            className={cn(
              'relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors duration-300',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 focus-visible:ring-offset-2',
              'disabled:cursor-not-allowed disabled:opacity-60',
              tetOn ? 'bg-red-700' : 'bg-ink/15'
            )}
          >
            <span
              className={cn(
                'inline-block h-5 w-5 rounded-full bg-white shadow transition-transform duration-300',
                tetOn ? 'translate-x-6' : 'translate-x-1'
              )}
            />
          </button>
        </div>

        <div className="mt-5 flex min-h-[20px] items-center gap-2 border-t border-ink/5 pt-4 text-xs">
          {tetOn === null ? (
            <span className="inline-flex items-center gap-2 text-ink-muted">
              <Loader2Icon className="h-3.5 w-3.5 animate-spin" /> Loading…
            </span>
          ) : saving ? (
            <span className="inline-flex items-center gap-2 text-ink-muted">
              <Loader2Icon className="h-3.5 w-3.5 animate-spin" /> Saving…
            </span>
          ) : error ? (
            <span role="alert" className="text-red-600">{error}</span>
          ) : (
            <span className="text-ink-muted">
              Status: <strong className={tetOn ? 'text-red-700' : 'text-ink'}>{tetOn ? 'On' : 'Off'}</strong>
              {savedAt && <> · saved at {savedAt.toLocaleTimeString()}</>}
            </span>
          )}
        </div>
      </section>
    </div>
  );
}
