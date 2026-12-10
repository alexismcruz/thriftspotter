import Link from "next/link";
import type { BlogPost } from "@/lib/blog";

/**
 * Compact row of blog guide cards. Used on city/state pages and the homepage
 * so crawlers reach blog posts from the site's most-crawled pages.
 */
export default function GuideLinks({
  posts,
  heading,
  subheading,
  showAllLink = false,
}: {
  posts: BlogPost[];
  heading: string;
  subheading?: string;
  showAllLink?: boolean;
}) {
  if (posts.length === 0) return null;

  return (
    <section className="mb-8">
      <div className="flex items-end justify-between mb-3">
        <div>
          <h2 className="text-lg font-bold text-stone-900">{heading}</h2>
          {subheading && <p className="text-stone-500 text-sm">{subheading}</p>}
        </div>
        {showAllLink && (
          <Link href="/blog" className="text-sm text-brand-600 hover:underline shrink-0 ml-4">
            All guides →
          </Link>
        )}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {posts.map((p) => (
          <Link
            key={p.slug}
            href={`/blog/${p.slug}`}
            className="group flex gap-3 items-center bg-white rounded-xl border border-stone-200 p-3 hover:border-brand-400 hover:shadow-md transition-all"
          >
            {p.imageUrl && (
              <div className="w-16 h-16 rounded-lg overflow-hidden bg-stone-100 shrink-0">
                <img src={p.imageUrl} alt={p.imageAlt ?? p.title} className="w-full h-full object-cover" loading="lazy" />
              </div>
            )}
            <div className="min-w-0">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-brand-600">
                {p.category ?? "City Guide"}
              </span>
              <p className="text-sm font-semibold text-stone-800 group-hover:text-brand-600 transition-colors leading-snug line-clamp-2">
                {p.title}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
