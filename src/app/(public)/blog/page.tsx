import type { Metadata } from "next";
import { getBlogPosts } from "@/lib/content";
import { BlogCard } from "@/components/sections/BlogCard";

export const metadata: Metadata = { title: "Blog" };

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <div className="container-app py-16 sm:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="font-display text-4xl font-bold text-ink">Health Articles & Insights</h1>
        <p className="mt-4 text-lg text-muted">
          Practical, evidence-based guidance on ENT and general health topics.
        </p>
      </div>

      {posts.length > 0 ? (
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <BlogCard key={post._id} post={post} />
          ))}
        </div>
      ) : (
        <p className="mt-14 text-center text-muted">No articles published yet — check back soon.</p>
      )}
    </div>
  );
}
