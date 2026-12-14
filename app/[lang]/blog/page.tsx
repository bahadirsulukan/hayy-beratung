import { ROUTES } from "@/lib/content";
import { BLOG_TOPICS, formatDate, getPosts } from "@/lib/blog";
import { localizedHref } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/params";
import { pageMetadata } from "@/lib/i18n/metadata";
import PageHeader from "@/components/PageHeader";
import CtaBand from "@/components/CtaBand";
import BlogList from "@/components/blog/BlogList";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  const lang = await getLang(params);
  const p = getDictionary(lang).pages.blog;
  return pageMetadata(lang, ROUTES.blog, p.metaTitle, p.metaDescription);
}

export default async function BlogPage({ params }: Props) {
  const lang = await getLang(params);
  const d = getDictionary(lang);
  const b = d.pages.blog;
  const posts = getPosts();
  const dates = Object.fromEntries(posts.map((p) => [p.slug, formatDate(p.date, lang)]));
  const intro = b.languageNote ? `${b.intro} ${b.languageNote}` : b.intro;

  return (
    <>
      <PageHeader title={b.title} intro={intro} />

      <section className="px-5 py-12 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <BlogList
            posts={posts}
            topics={BLOG_TOPICS}
            dates={dates}
            basePath={localizedHref(lang, ROUTES.blog)}
            labels={{ all: b.all, readingTime: b.readingTime, readMore: b.readMore, topics: b.topics }}
          />
        </div>
      </section>

      <CtaBand lang={lang} />
    </>
  );
}
