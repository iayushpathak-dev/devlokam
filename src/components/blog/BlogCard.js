import Image from "next/image";
import Link from "@/components/ui/Link";

export default function BlogCard({ post, readSuffix }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group block overflow-hidden rounded-lg border border-border bg-card transition-smooth hover:border-gold"
    >
      <div className="relative aspect-[16/9] overflow-hidden">
        {post.coverImage ? (
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover transition-smooth duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="gradient-sunset h-full w-full" />
        )}
      </div>
      <div className="p-6">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gold">
          {post.tag} · {post.readMinutes} {readSuffix}
        </p>
        <h2 className="mb-2 font-display text-xl font-semibold text-maroon">{post.title}</h2>
        <p className="text-sm text-muted-foreground">{post.excerpt}</p>
      </div>
    </Link>
  );
}
