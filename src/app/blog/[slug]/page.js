import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageShell from "@/components/pages/PageShell";
import Newsletter from "@/components/blog/Newsletter";
import { getBlogPage, getBlogPost, getBlogPosts } from "@/lib/content";

export function generateStaticParams() {
  return getBlogPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return {
    title: post.metaTitle,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: "article", publishedTime: post.date, images: post.coverImage ? [post.coverImage] : [] },
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();
  const page = getBlogPage();

  return (
    <PageShell eyebrow={`${post.tag} · ${post.readMinutes} ${page.readSuffix}`} heading={post.title} intro={post.excerpt}>
      {post.coverImage && (
        <div className="relative aspect-[16/9] overflow-hidden rounded-lg">
          <Image src={post.coverImage} alt={post.title} fill sizes="(min-width: 896px) 896px, 100vw" className="object-cover" />
        </div>
      )}

      {post.sections.map((s) => (
        <section key={s.heading} className="space-y-3">
          <h2 className="font-display text-2xl font-semibold text-maroon">{s.heading}</h2>
          {s.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          {s.list && (
            <ul className="list-disc space-y-1 pl-6">
              {s.list.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
        </section>
      ))}

      <aside className="rounded-lg border border-border bg-card p-6">
        <h2 className="mb-3 font-display text-lg font-semibold text-maroon">{page.article.exploreHeading}</h2>
        <ul className="flex flex-wrap gap-3">
          {post.related.map((r) => (
            <li key={r.to}>
              <Link href={r.to} className="text-sm text-gold hover:underline">
                {r.label} →
              </Link>
            </li>
          ))}
          <li>
            <Link href="/blog" className="text-sm text-gold hover:underline">
              {page.article.moreLabel} →
            </Link>
          </li>
        </ul>
      </aside>

      <Newsletter config={page.newsletter} />
    </PageShell>
  );
}
