import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { getBlogPostBySlug } from "@/lib/content";
import { formatDate } from "@/lib/utils";
import { ArrowLeft, ImageIcon } from "@/components/icons";
import { Badge } from "@/components/ui/Badge";
import { CtaBanner } from "@/components/sections/CtaBanner";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) notFound();

  return (
    <article className="py-16 sm:py-24">
      <div className="container-app max-w-3xl">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-700 hover:underline"
        >
          <ArrowLeft className="size-4" />
          Back to Articles
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {post.tags?.map((tag: string) => (
            <Badge key={tag} variant="primary">
              {tag}
            </Badge>
          ))}
        </div>

        <h1 className="mt-4 font-display text-3xl font-bold text-ink sm:text-4xl">{post.title}</h1>
        <div className="mt-4 flex items-center gap-3 text-sm text-muted">
          <span>{post.author}</span>
          {post.publishedAt && (
            <>
              <span>&middot;</span>
              <span>{formatDate(post.publishedAt)}</span>
            </>
          )}
        </div>

        <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-2xl bg-surface-alt">
          {post.coverImage ? (
            <Image src={post.coverImage} alt={post.title} fill className="object-cover" priority />
          ) : (
            <div className="flex h-full items-center justify-center text-primary-200">
              <ImageIcon className="size-12" />
            </div>
          )}
        </div>

        <div className="prose prose-slate mt-10 max-w-none prose-headings:font-display prose-headings:text-ink prose-p:text-ink-soft prose-p:leading-relaxed prose-a:text-primary-700 prose-strong:text-ink">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown>
        </div>
      </div>

      <div className="mt-16">
        <CtaBanner
          heading="Have a Similar Concern?"
          subheading="Book a consultation and get a personalized assessment."
        />
      </div>
    </article>
  );
}
