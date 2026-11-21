import PageShell from "@/components/pages/PageShell";
import BlogCard from "@/components/blog/BlogCard";
import Newsletter from "@/components/blog/Newsletter";
import { getBlogPage, getBlogPosts } from "@/lib/content";

const page = getBlogPage();

export const metadata = {
  title: page.seo.title,
  description: page.seo.description,
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <PageShell eyebrow={page.eyebrow} heading={page.heading} intro={page.intro}>
      <div className="grid gap-6 md:grid-cols-2">
        {getBlogPosts().map((post) => (
          <BlogCard key={post.slug} post={post} readSuffix={page.readSuffix} />
        ))}
      </div>
      <Newsletter config={page.newsletter} />
    </PageShell>
  );
}
