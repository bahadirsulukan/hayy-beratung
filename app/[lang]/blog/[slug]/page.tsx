import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import { LOCALES, localizedHref } from "@/lib/i18n/config";
import { ROUTES } from "@/lib/content";
import { allSlugs, formatDate, getPost, relatedPosts } from "@/lib/blog";
import { getDictionary } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/params";
import BlogCover from "@/components/blog/BlogCover";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import { blogPostingLd, jsonLdHtml } from "@/lib/structured-data";

type Props = { params: Promise<{ lang: string; slug: string }> };

export function generateStaticParams() {
  return LOCALES.flatMap((lang) => allSlugs().map((slug) => ({ lang, slug })));
}

// Unbekannte Artikel laufen bis notFound() durch, damit not-found.tsx
// in diesem Ordner greift (bei false käme die Standard-404 von Next.js).
export const dynamicParams = true;

export async function generateMetadata({ params }: Props) {
  const lang = await getLang(params);
  const { slug } = await params;
  const post = getPost(slug, lang);
  if (!post) return {};
  const path = `${ROUTES.blog}/${post.slug}`;
  // Ohne Übersetzung zeigt die Seite den türkischen Text: dann ist die türkische Fassung kanonisch.
  return {
    title: `${post.title} | HAYY Beratung`,
    description: post.excerpt,
    alternates: {
      canonical: localizedHref(post.lang, path),
      // Nur Sprachen, in denen der Artikel wirklich übersetzt ist (wie in der Sitemap).
      languages: Object.fromEntries(
        LOCALES.filter((l) => getPost(slug, l)?.lang === l).map((l) => [l, localizedHref(l, path)]),
      ),
    },
    openGraph: { type: "article", title: post.title, description: post.excerpt, publishedTime: post.date, locale: lang },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const lang = await getLang(params);
  const { slug } = await params;
  const post = getPost(slug, lang);
  if (!post) notFound();

  const d = getDictionary(lang);
  const b = d.pages.blog;
  const blogHref = localizedHref(lang, ROUTES.blog);
  const minutes = b.readingTime.replace("{n}", String(post.minutes));
  const related = relatedPosts(post, lang);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(blogPostingLd(post)) }} />
      <article lang={post.lang} className="px-5 pt-10 pb-16 lg:px-8 lg:pt-14 lg:pb-24">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <Link
              href={blogHref}
              lang={lang}
              className="inline-flex items-center gap-2 text-[14.5px] font-medium text-ink/70 transition-colors hover:text-hayy-blue"
            >
              <ArrowLeft size={16} weight="bold" aria-hidden />
              {b.back}
            </Link>

            <p lang={lang} className="mt-8 flex flex-wrap items-center gap-x-2.5 text-[13.5px] text-muted">
              <span className="font-semibold tracking-wide text-hayy-blue">{b.topics[post.topic]}</span>
              <span aria-hidden>·</span>
              <time dateTime={post.date}>{formatDate(post.date, lang)}</time>
              <span aria-hidden>·</span>
              <span>{minutes}</span>
            </p>
            <h1 className="display mt-4 text-4xl text-ink md:text-5xl lg:text-[54px]">{post.title}</h1>
            {post.lang !== lang && b.turkishOnly && (
              <p lang={lang} className="mt-5 rounded-2xl bg-sky-mist/50 px-5 py-3 text-[15px] text-ink/75">
                {b.turkishOnly}
              </p>
            )}
          </Reveal>
        </div>

        <Reveal className="mx-auto mt-10 max-w-5xl">
          <div className="relative aspect-[16/8] overflow-hidden rounded-3xl">
            <BlogCover image={post.image} topic={post.topic} sizes="(min-width: 1024px) 1024px, 100vw" priority />
          </div>
        </Reveal>

        <div className="mx-auto mt-12 max-w-3xl">
          <div className="blog-prose" dangerouslySetInnerHTML={{ __html: post.html }} />
        </div>
      </article>

      {related.length > 0 && (
        <section lang={lang} className="border-t border-ink/8 bg-warm-sand/40 px-5 py-16 lg:px-8 lg:py-20">
          <div className="mx-auto max-w-7xl">
            <h2 className="display text-3xl text-ink md:text-4xl">{b.more}</h2>
            <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`${blogHref}/${p.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-ink/8 transition-shadow hover:shadow-[0_20px_50px_-30px_rgb(43_52_64/0.35)]"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <BlogCover image={p.image} topic={p.topic} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
                    </div>
                    <div className="p-6">
                      <p className="text-[13px] font-semibold tracking-wide text-hayy-blue">{b.topics[p.topic]}</p>
                      <h3 lang={p.lang} className="display mt-2 text-[22px] leading-snug text-ink transition-colors group-hover:text-hayy-blue">
                        {p.title}
                      </h3>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBand lang={lang} />
    </>
  );
}
