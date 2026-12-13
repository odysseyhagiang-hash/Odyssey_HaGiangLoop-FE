import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { apiGetAdminPost } from '../lib/api';
import type { BlogPost } from '../lib/types';
import { JournalPost } from './JournalPost';

export function ArticlePreview() {
  const { id } = useParams();
  const [post, setPost] = useState<BlogPost>();
  const [error, setError] = useState('');
  useEffect(() => {
    const meta = document.createElement('meta'); meta.name = 'robots'; meta.content = 'noindex,nofollow,noarchive'; document.head.append(meta);
    let active = true;
    if (id) apiGetAdminPost(id).then(value => { if (active) setPost(value); }).catch(err => { if (active) setError(err.message); });
    const clear = () => { setPost(undefined); };
    window.addEventListener('pagehide', clear);
    return () => { active = false; meta.remove(); window.removeEventListener('pagehide', clear); };
  }, [id]);
  if (error) return <main className="p-10"><h1>Preview unavailable</h1><p role="alert">{error}</p><Link to="/login">Sign in</Link></main>;
  if (!post) return <main className="p-10" role="status">Loading private preview…</main>;
  return <><div className="bg-amber-50 border-b p-4 text-center">Private preview · Saved version {post.revisionNo ?? 0} · <Link to="/admin">Back to admin</Link></div><JournalPost previewPost={post} /></>;
}
