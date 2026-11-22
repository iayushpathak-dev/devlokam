import PageShell from "@/components/pages/PageShell";
import BlogCard from "@/components/blog/BlogCard";
import Newsletter from "@/components/blog/Newsletter";
import { getBlogPage, getBlogPosts } from "@/lib/content";
import { pageAlternates } from "@/i18n/metadata";

export async function generateMetadata() {
  const page = await getBlogPage();
  return { title: page.seo.title, description: page.seo.description, alternates: await pageAlternates("/blog") };
}

export default async function BlogPage() {
  const [page, posts] = await Promise.all([getBlogPage(), getBlogPosts()]);
  return (
    <PageShell eyebrow={page.eyebrow} heading={page.heading} intro={page.intro}>
      <div className="grid gap-6 md:grid-cols-2">
        {posts.map((post) => (
          <BlogCard key={post.slug} post={post} readSuffix={page.readSuffix} />
        ))}
      </div>
      <Newsletter config={page.newsletter} />
    </PageShell>
  );
}
