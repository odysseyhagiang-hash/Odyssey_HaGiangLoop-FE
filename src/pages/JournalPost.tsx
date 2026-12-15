import { ArticleMarkdown } from '../components/ArticleMarkdown';
import { ARTICLE_TOOLS_MARKER } from '../lib/articleTools';
import { useState, useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeftIcon } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { useSeo } from '../hooks/useSeo';
import { articleDescription, iso } from '../lib/pageSeo';
import { articleTitle } from '../lib/seoTitles';
import { apiGetPostBySlug, apiGetPosts } from '../lib/api';
import { blogImageOnError, formatDate } from '../lib/utils';
import { PageHero } from '../components/layout/PageHero';
import { PostCard } from '../components/cards/PostCard';
import { Reveal, Stagger } from '../components/ui/Reveal';
import { Container, Section, SectionHeading } from '../components/ui/Section';
import { NotFound } from './NotFound';
import { BlogPost } from '../lib/types';

export function JournalPost({ previewPost }: { previewPost?: BlogPost } = {}) {
  const { slug } = useParams<{ slug: string; }>();
  const [post, setPost] = useState<BlogPost | undefined>(undefined);
  const [postsList, setPostsList] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (previewPost) { setPost(previewPost); setPostsList([]); setLoading(false); return; }
    if (!slug) return;
    let active = true;
    setLoading(true);
    setPost(undefined);
    setPostsList([]);
    apiGetPostBySlug(slug).then(foundPost => {
      if (!active) return;
      setPost(foundPost);
      setLoading(false);
    }).catch(() => {
      if (active) setLoading(false);
    });
    apiGetPosts().then(posts => {
      if (active) setPostsList(posts);
    }).catch(() => { /* Related articles are optional. */ });
    return () => { active = false; };
  }, [slug, previewPost]);

  useSeo({
    title: post && (previewPost || post.slug === slug) ? articleTitle(post) : '',
    disableSuffix: true,
    description: post ? articleDescription(post) : 'This article could not be found.',
    article: post && !previewPost && post.slug === slug ? post : undefined,
    image: post?.cover,
    type: 'article',
    ready: !loading && !!post && post.slug === slug,
    canonical: slug ? `https://www.odysseyhagiangloop.com/blog/${slug}` : undefined,
  });

  if (loading) {
    return (
      <main id="main" className="w-full bg-canvas animate-pulse">
        <Section tone="canvas">
          <Container className="text-center py-40">
            <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-forest-900 border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]" role="status">
              <span className="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![rect(0,0,0,0)]">Loading article...</span>
            </div>
          </Container>
        </Section>
      </main>
    );
  }

  if (!post) return <NotFound />;

  if (!previewPost && slug && post.slug !== slug && post.aliases?.includes(slug)) {
    return <Navigate replace to={'/blog/' + post.slug + window.location.search + window.location.hash} />;
  }
  const aliases = new Map<string, string>();
  for (const item of postsList) for (const old of item.aliases || []) aliases.set(old, item.slug);
  const source = Array.isArray(post.body) ? post.body.join('\n\n') : String(post.body || '');
  const markdownBody = aliases.size ? source.replace(
    /(\]\(\s*<?)(?:https?:\/\/(?:www\.)?odysseyhagiangloop\.com)?\/blog\/([a-zA-Z0-9_-]+)\/?(?=[?#>\s)])/g,
    (link, prefix, old) => aliases.has(old) ? prefix + '/blog/' + aliases.get(old) : link
  ) : source;
  const related = postsList.filter((item) => item.slug !== post.slug).slice(0, 3);

  return (
    <main id="main" className="w-full bg-canvas">
      <PageHero
        eyebrow={`${post.category} · ${post.readingTime}`}
        title={post.title}
        description={post.excerpt}
        image={post.cover}
        imageAlt={post.title}>
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-white break-words">
          {post.authorName && <span>By {post.authorName}</span>}
          {post.publishedAt && <span>Published <time dateTime={iso(post.publishedAt)}>{formatDate(post.publishedAt)}</time></span>}
          {post.lastMajorAt && <span>Last updated <time dateTime={iso(post.lastMajorAt)}>{formatDate(post.lastMajorAt)}</time></span>}
          {post.reviewedBy && <span>Reviewed by {post.reviewedBy}</span>}
        </div>
      </PageHero>

      <Section tone="canvas">
        <Container className="max-w-[920px]">
          <Reveal>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-sm text-ink-muted transition-colors hover:text-forest-500">
              <ArrowLeftIcon aria-hidden="true" className="h-4 w-4" />
              All blog posts
            </Link>

            {previewPost && <p className="mt-6 text-sm">Private preview · {post.status}</p>}
            {post.updateSummary && <aside className="mt-8 rounded-2xl border border-forest-500/20 bg-forest-50 p-5 text-forest-900">
              <h2 className="font-display text-xl">What’s new in this update</h2>
              <p className="mt-2 whitespace-pre-wrap break-words">{post.updateSummary}</p>
            </aside>}
          </Reveal>

          <Reveal className="mt-10">
            {markdownBody.includes(ARTICLE_TOOLS_MARKER) ? <ArticleMarkdown body={markdownBody} /> : <ReactMarkdown
              components={{
                h2: ({ children }) => (
                  <h2 className="mt-8 mb-3 font-display text-[1.4rem] font-bold leading-snug text-ink sm:text-[1.65rem]">
                    {children}
                  </h2>
                ),
                h3: ({ children }) => (
                  <h3 className="mt-6 mb-2 font-display text-lg font-bold leading-snug text-ink sm:text-xl">
                    {children}
                  </h3>
                ),
                p: ({ children }) => {
                  const str = Array.isArray(children)
                    ? children.map(c => (typeof c === 'string' ? c : '')).join('')
                    : (typeof children === 'string' ? children : '');
                  if (str === '\u00a0' || str === '&nbsp;' || str.trim() === '&nbsp;') {
                    return <div className="h-6" aria-hidden="true" />;
                  }
                  return (
                    <p className="mb-5 text-[15px] sm:text-[16px] leading-[1.85] text-ink-soft whitespace-pre-line">{children}</p>
                  );
                },
                strong: ({ children }) => (
                  <strong className="font-bold text-ink">{children}</strong>
                ),
                ul: ({ children }) => (
                  <ul className="mb-5 space-y-2 pl-5 list-disc text-forest-600">{children}</ul>
                ),
                ol: ({ children }) => (
                  <ol className="mb-5 space-y-2 pl-5 list-decimal text-forest-600">{children}</ol>
                ),
                li: ({ children }) => (
                  <li className="text-[15px] sm:text-[16px] leading-relaxed text-ink-soft [&>p]:inline [&>p]:m-0">
                    {children}
                  </li>
                ),
                blockquote: ({ children }) => (
                  <blockquote className="my-6 border-l-2 border-gold-300 pl-6 font-display text-lg italic text-ink/80">
                    {children}
                  </blockquote>
                ),
                hr: () => (
                  <hr className="my-8 border-ink/10" />
                ),
                a: ({ href, children }) => (
                  <a href={href} className="text-forest-500 underline underline-offset-2 transition-colors hover:text-forest-700">
                    {children}
                  </a>
                ),
                img: ({ src, alt }) => (
                  <figure className="my-8">
                    <img src={src} alt={alt || ''} onError={blogImageOnError(src || alt || '')} className="w-full h-auto max-h-[550px] object-cover" />
                    {alt && (
                      <figcaption className="mt-2.5 text-center text-xs text-ink-muted italic">
                        {alt}
                      </figcaption>
                    )}
                  </figure>
                ),
              }}

            >
              {markdownBody
                .replace(/(#{1,6})([^\s#])/g, '$1 $2')
                .replace(/<b>(.*?)<\/b>/gi, '**$1**')
                .replace(/<strong>(.*?)<\/strong>/gi, '**$1**')
                .replace(/\n{3,}/g, (match) => {
                  const extraCount = match.length - 2;
                  return '\n\n' + '&nbsp;\n\n'.repeat(extraCount);
                })}
            </ReactMarkdown>}
          </Reveal>
        </Container>
      </Section>

      <Section tone="parchment">
        <Container>
          <SectionHeading eyebrow="Keep reading" title="More from the blog" />
          <Stagger className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <PostCard key={item.slug} post={item} />
            ))}
          </Stagger>
        </Container>
      </Section>
    </main>
  );
}
