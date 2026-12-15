import { BlogPost } from './types';
import { deletePost as deleteLocalPost } from './storage';
import { blogFallbackImage } from './utils';

const getApiBase = () => {
  return import.meta.env.VITE_API_URL ?? `${window.location.protocol}//${window.location.hostname}:5000/api`;
};

export class ApiError extends Error {
  constructor(message: string, public status: number) { super(message); }
}
async function confirmedResponse(res: Response) {
  const json = await res.json().catch(() => null);
  if (!res.ok || !json?.success) {
    const message = res.status === 401 ? 'Your session expired. Your changes are still here. Sign in in another tab, then retry.' : json?.message || `Unable to save (${res.status}). Please retry; your changes have been kept.`;
    throw new ApiError(message, res.status);
  }
  return json;
}

// ─── Review stats (Google + TripAdvisor) ──────────────────────────────────────

export interface ReviewSourceStats {
  rating: number;
  count: number;
  source?: 'manual' | 'api';
  updatedAt?: string | null;
}

export interface ReviewStats {
  google: ReviewSourceStats;
  tripadvisor: ReviewSourceStats;
}

const isValidSource = (s: any): s is ReviewSourceStats =>
  s && typeof s.rating === 'number' && typeof s.count === 'number' && s.count > 0;

export async function fetchReviewStats(): Promise<ReviewStats | null> {
  try {
    const res = await fetch(`${getApiBase()}/review-stats`);
    if (!res.ok) return null;
    const json = await res.json();
    const { google, tripadvisor } = json?.data ?? {};
    if (!isValidSource(google) || !isValidSource(tripadvisor)) return null;
    return { google, tripadvisor };
  } catch {
    return null;
  }
}

// ─── Site settings (theme toggles, admin-controlled) ─────────────────────────

export interface SiteSettings {
  tetThemeEnabled: boolean;
}

export async function apiGetSiteSettings(): Promise<SiteSettings | null> {
  try {
    const res = await fetch(`${getApiBase()}/settings`, { cache: 'no-store' });
    if (!res.ok) return null;
    const json = await res.json();
    if (typeof json?.data?.tetThemeEnabled !== 'boolean') return null;
    return { tetThemeEnabled: json.data.tetThemeEnabled };
  } catch {
    return null;
  }
}

export async function apiUpdateSiteSettings(patch: SiteSettings): Promise<SiteSettings> {
  const res = await fetch(`${getApiBase()}/settings`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ tetThemeEnabled: Boolean(patch.tetThemeEnabled) }),
  });
  const json = await confirmedResponse(res);
  return { tetThemeEnabled: Boolean(json.data?.tetThemeEnabled) };
}

// ─── Auth API ─────────────────────────────────────────────────────────────────

export async function apiLogin(
  username: string,
  password: string,
  rememberMe: boolean
): Promise<{ success: boolean; message: string }> {
  const res = await fetch(`${getApiBase()}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ username, password, rememberMe }),
  });
  const json = await res.json();
  return { success: json.success, message: json.message };
}

export async function apiLogout(): Promise<void> {
  try {
    await fetch(`${getApiBase()}/auth/logout`, {
      method: 'POST',
      credentials: 'include',
    });
  } catch (err) {
    console.warn('[API] Logout request failed', err);
  }
}

export async function apiVerifyAuth(): Promise<boolean> {
  try {
    const res = await fetch(`${getApiBase()}/auth/verify`, {
      credentials: 'include',
    });
    if (!res.ok) return false;
    const json = await res.json();
    return json.success === true;
  } catch {
    return false;
  }
}

const vietnamDate = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' });
const mapBackendToFrontend = (item: any): BlogPost => {
  const body = item.content ? [item.content] : [];
  return {
    _id: item._id,
    status: item.status || 'published',
    publishAt: item.publishAt || null,
    updatedAt: item.updatedAt,
    editedAt: item.editedAt || item.updatedAt,
    lastMajorAt: item.lastMajorAt || undefined,
    authorName: item.authorName || '',
    reviewedBy: item.reviewedBy || '',
    updateSummary: item.updateSummary || '',
    importantLinksChanged: item.importantLinksChanged,
    slug: item.slug,
    revisionNo: item.revisionNo,
    currentSlug: item.currentSlug,
    hasPending: item.hasPending,
    kind: item.kind,
    aliases: item.aliases,
    title: item.title,
    seoTitle: item.seoTitle || '',
    metaDescription: item.metaDescription || '',
    publishedAt: item.publishedAt || (item.status === 'published' ? item.createdAt : undefined),
    excerpt: item.excerpt || '',
    body: body.length > 0 ? body : [''],
    cover: item.thumbnail?.url || item.cover || blogFallbackImage(item.slug),
    date: vietnamDate.format(new Date(item.publishedAt || item.createdAt || Date.now())),
    readingTime: item.readingTime || '5 min read',
    category: item.category || 'Journal',
  };
};

export async function apiGetPosts(admin = false): Promise<BlogPost[]> {
  try {
    const res = await fetch(`${getApiBase()}/blogs${admin ? '/admin' : ''}?limit=100`, { credentials: 'include', cache: 'no-store' });
    if (!res.ok) throw new Error('API server returned error');
    const json = await res.json();
    if (json.success && json.data?.blogs) {
      return json.data.blogs.map(mapBackendToFrontend);
    }
    throw new Error('API returned unsuccessful response');
  } catch (err) {
    throw err;
  }
}

export async function apiGetPostBySlug(slug: string): Promise<BlogPost | undefined> {
  try {
    const res = await fetch(`${getApiBase()}/blogs/${slug}`);
    if (res.status === 404) return undefined;
    if (!res.ok) throw new Error('API server returned error');
    const json = await res.json();
    if (json.success && json.data) {
      return mapBackendToFrontend(json.data);
    }
    throw new Error('API returned unsuccessful response');
  } catch (err) {
    throw err;
  }
}

// Cloudinary unsigned upload: ảnh bài viết mới được upload thẳng từ trình duyệt lên Cloudinary,
// backend chỉ nhận lại URL (secure_url) qua field `cover`. Preset phải để chế độ "Unsigned".
const CLOUDINARY_CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || 'ize5h4fj';
const CLOUDINARY_UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || 'Odyssey_HaGiang';

export async function apiUploadBlogImage(file: File): Promise<{ url: string; publicId?: string }> {
  if (!file.type.startsWith('image/')) throw new Error('Only image files are allowed');
  if (file.size > 5 * 1024 * 1024) throw new Error('Image must be 5MB or smaller');

  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);

  const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`, {
    method: 'POST',
    body: formData,
  });
  const json = await res.json();
  if (!res.ok || !json.secure_url) {
    throw new Error(json.error?.message || `Cloudinary upload failed (${res.status})`);
  }
  return { url: json.secure_url as string, publicId: json.public_id as string };
}

export async function apiSavePost(
  postData: Omit<BlogPost, 'cover'>,
  coverUrl: string
): Promise<BlogPost> {
  const payload = {
    title: postData.title,
    seoTitle: postData.seoTitle,
    metaDescription: postData.metaDescription,
    newSlug: postData.newSlug,
    expectedRevision: postData.revisionNo,
    kind: postData.kind,
    authorName: postData.authorName,
    reviewedBy: postData.reviewedBy,
    updateSummary: postData.updateSummary,
    importantLinksChanged: postData.importantLinksChanged,
    excerpt: postData.excerpt,
    content: postData.body.join('\n\n'),
    readingTime: postData.readingTime,
    category: postData.category,
    status: postData.status || 'published',
    publishAt: postData.publishAt || null,
    expectedUpdatedAt: postData.updatedAt,
    clientRequestId: postData._id ? undefined : postData.clientRequestId,
    cover: coverUrl, // static path, e.g. /Blog/12.webp
  };

  const isEdit = !!postData._id;
  const url = isEdit
    ? `${getApiBase()}/blogs/${postData._id}`
    : `${getApiBase()}/blogs`;

  try {
    const res = await fetch(url, {
      method: isEdit ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      credentials: 'include',
      signal: AbortSignal.timeout(90000),
    });

    const json = await confirmedResponse(res);
    if (json.success && json.data) {
      const savedPost = mapBackendToFrontend(json.data);
      return savedPost;
    }
    throw new Error('API save returned unsuccessful response');
  } catch (err) {
    throw err;
  }
}

export async function apiDeletePost(idOrSlug: string, slug: string): Promise<boolean> {
  const url = idOrSlug && idOrSlug.length > 12 // MongoDB ObjectIDs are typically 24 hex chars
    ? `${getApiBase()}/blogs/${idOrSlug}`
    : `${getApiBase()}/blogs/${slug}`; // Fallback

  try {
    const res = await fetch(url, { method: 'DELETE', credentials: 'include', signal: AbortSignal.timeout(90000) });
    const json = await confirmedResponse(res);
    if (json.success) {
      deleteLocalPost(slug);
      return true;
    }
    throw new Error('API delete returned unsuccessful response');
  } catch (err) {
    throw err;
  }
}

export interface ArticleVersion {
  version: number; actor: string; action: string; kind: string;
  savedAt: string; releasedAt?: string; snapshot: Record<string, unknown>;
}
export async function apiGetHistory(id: string, before?: number): Promise<ArticleVersion[]> {
  const url = getApiBase() + '/blogs/admin/' + encodeURIComponent(id) + '/history';
  const res = await fetch(url + (before ? '?before=' + before : ''), { credentials: 'include', cache: 'no-store' });
  return (await confirmedResponse(res)).data;
}
export async function apiGetAdminPost(id: string): Promise<BlogPost> {
  const res = await fetch(`${getApiBase()}/blogs/admin/${encodeURIComponent(id)}`, { credentials: 'include', cache: 'no-store' });
  return mapBackendToFrontend((await confirmedResponse(res)).data);
}
export async function apiGetPublishingConfig(): Promise<{ schedulerEnabled: boolean }> {
  const res = await fetch(`${getApiBase()}/blogs/admin/config`, { credentials: 'include', cache: 'no-store' });
  return (await confirmedResponse(res)).data;
}

// ─── Contact API ──────────────────────────────────────────────────────────────

import {
  ContactSubmission,
  getContacts as getLocalContacts,
  updateContactStatus as updateLocalContactStatus,
  deleteContact as deleteLocalContact,
} from './storage';

/** Map API response → FE ContactSubmission shape */
const mapContact = (item: any): ContactSubmission => ({
  id: item._id,
  name: item.name,
  email: item.email,
  whatsapp: item.whatsapp || '',
  arrivalDate: item.arrivalDate || '',
  guests: item.guests || '1',
  topic: item.topic,
  message: item.message,
  date: item.date || item.createdAt || new Date().toISOString(),
  status: item.status || 'new',
  replyContent: item.replyContent || '',
  repliedAt: item.repliedAt || '',
});

export async function apiSaveContact(
  payload: Omit<ContactSubmission, 'id' | 'date' | 'status'>,
  clientRequestId?: string
): Promise<void> {
  try {
    const res = await fetch(`${getApiBase()}/contacts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...payload, clientRequestId }),
      signal: AbortSignal.timeout(90000),
    });
    await confirmedResponse(res);
  } catch (err) {
    throw err;
  }
}

export async function fetchServerContacts(signal?: AbortSignal): Promise<ContactSubmission[]> {
  const res = await fetch(`${getApiBase()}/contacts?limit=200&sort=date&order=desc`, { credentials: 'include', cache: 'no-store', signal });
  if (!res.ok) throw new ApiError('Could not refresh contacts', res.status);
  const json = await res.json();
  if (!json.success || !Array.isArray(json.data?.contacts)) throw new Error('Invalid contact list');
  return json.data.contacts.map(mapContact);
}

export async function apiGetContacts(): Promise<ContactSubmission[]> {
  try {
    return await fetchServerContacts();
  } catch (err) {
    console.warn('[API] Failed to get contacts, using localStorage fallback', err);
    return getLocalContacts();
  }
}

export async function apiUpdateContactStatus(
  id: string,
  status: ContactSubmission['status'],
  replyContent?: string
): Promise<void> {
  try {
    const body: Record<string, string> = { status };
    if (replyContent) body.replyContent = replyContent;
    const res = await fetch(`${getApiBase()}/contacts/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error(`Server ${res.status}`);
  } catch (err) {
    console.warn('[API] Failed to update contact status, using localStorage fallback', err);
    updateLocalContactStatus(id, status, replyContent);
  }
}

export async function apiDeleteContact(id: string): Promise<void> {
  try {
    const res = await fetch(`${getApiBase()}/contacts/${id}`, { method: 'DELETE', credentials: 'include' });
    if (!res.ok) throw new Error(`Server ${res.status}`);
  } catch (err) {
    console.warn('[API] Failed to delete contact, using localStorage fallback', err);
    deleteLocalContact(id);
  }
}

// ─── Subscriber API ───────────────────────────────────────────────────────────

import {
  Subscriber,
  addSubscriber as addLocalSubscriber,
  getSubscribers as getLocalSubscribers,
  deleteSubscriber as deleteLocalSubscriber,
} from './storage';

export async function apiAddSubscriber(email: string): Promise<void> {
  try {
    const res = await fetch(`${getApiBase()}/subscribers`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });
    if (!res.ok) {
      // 409 = already subscribed — not an error from UX perspective
      if (res.status === 409) return;
      throw new Error(`Server ${res.status}`);
    }
  } catch (err) {
    console.warn('[API] Failed to add subscriber, using localStorage fallback', err);
    addLocalSubscriber(email);
  }
}

export async function apiGetSubscribers(): Promise<Subscriber[]> {
  try {
    const res = await fetch(`${getApiBase()}/subscribers?limit=500`, { credentials: 'include' });
    if (!res.ok) throw new Error(`Server ${res.status}`);
    const json = await res.json();
    if (json.success && json.data?.subscribers) {
      return json.data.subscribers.map((s: any): Subscriber => ({
        email: s.email,
        subscribedAt: s.subscribedAt || s.createdAt || new Date().toISOString(),
      }));
    }
    throw new Error('Unexpected response shape');
  } catch (err) {
    console.warn('[API] Failed to get subscribers, using localStorage fallback', err);
    return getLocalSubscribers();
  }
}

export async function apiDeleteSubscriber(email: string): Promise<void> {
  try {
    const res = await fetch(`${getApiBase()}/subscribers/${encodeURIComponent(email)}`, {
      method: 'DELETE',
      credentials: 'include',
    });
    if (!res.ok) throw new Error(`Server ${res.status}`);
  } catch (err) {
    console.warn('[API] Failed to delete subscriber, using localStorage fallback', err);
    deleteLocalSubscriber(email);
  }
}
