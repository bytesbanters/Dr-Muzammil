import Link from "next/link";
import Image from "next/image";
import { formatDate } from "@/lib/utils";
import { ArrowRight, ImageIcon } from "@/components/icons";

export type BlogPostSummary = {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  coverImage?: string;
  tags?: string[];
  publishedAt?: string | Date;
};

export function BlogCard({ post }: { post: BlogPostSummary }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary-900/[0.06]"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-alt">
        {post.coverImage ? (
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            sizes="(min-width: 1024px) 33vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-primary-200">
            <ImageIcon className="size-10" />
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        {post.tags && post.tags.length > 0 && (
          <p className="text-xs font-semibold tracking-wide text-primary-700 uppercase">
            {post.tags[0]}
          </p>
        )}
        <h3 className="mt-2 font-display text-lg font-semibold text-ink group-hover:text-primary-700">
          {post.title}
        </h3>
        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-muted">
          {post.excerpt}
        </p>
        <div className="mt-4 flex items-center justify-between text-xs text-muted">
          {post.publishedAt && <span>{formatDate(post.publishedAt)}</span>}
          <span className="flex items-center gap-1 font-medium text-primary-700">
            Read more <ArrowRight className="size-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
