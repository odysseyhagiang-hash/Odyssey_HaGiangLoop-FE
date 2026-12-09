import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { apiGetSiteSettings, type SiteSettings } from '../lib/api';

// Khi API lỗi / chưa trả về thì mặc định tắt mọi theme đặc biệt
export const DEFAULT_SITE_SETTINGS: SiteSettings = { tetThemeEnabled: false };

// Dùng chung 1 request cho mọi component (Navbar, Home, Footer...) trong 1 lần load trang
let cached: SiteSettings | null = null;
let pending: Promise<SiteSettings | null> | null = null;
const listeners = new Set<(s: SiteSettings) => void>();

/** CRM gọi sau khi lưu để mọi component đang mở cập nhật ngay, không cần reload. */
export function setSiteSettingsCache(next: SiteSettings) {
  cached = next;
  listeners.forEach((fn) => fn(next));
}

export function useSiteSettings(): SiteSettings {
  const [settings, setSettings] = useState<SiteSettings>(cached ?? DEFAULT_SITE_SETTINGS);

  useEffect(() => {
    listeners.add(setSettings);
    if (!cached) {
      pending = pending ?? apiGetSiteSettings();
      pending.then((data) => {
        if (!data) {
          pending = null; // cho phép thử lại ở lần mount sau
          return;
        }
        setSiteSettingsCache(data);
      });
    }
    return () => {
      listeners.delete(setSettings);
    };
  }, []);

  return settings;
}

/** Giao diện Tết chỉ áp dụng cho trang chủ ("/") khi admin bật trong CRM. */
export function useTetTheme(): boolean {
  const { tetThemeEnabled } = useSiteSettings();
  const { pathname } = useLocation();
  return tetThemeEnabled && pathname === '/';
}
