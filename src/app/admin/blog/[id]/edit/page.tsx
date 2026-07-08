import { notFound } from "next/navigation";
import { dbConnect } from "@/lib/db";
import { BlogPost } from "@/models/BlogPost";
import { BlogEditor } from "@/components/admin/BlogEditor";

export default async function EditBlogPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  await dbConnect();
  const post = await BlogPost.findById(id).lean();
  if (!post) notFound();

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">Edit Post</h1>
      <div className="mt-6">
        <BlogEditor
          postId={id}
          initial={{
            title: post.title,
            slug: post.slug,
            excerpt: post.excerpt,
            content: post.content,
            coverImage: post.coverImage || "",
            tags: post.tags || [],
            isPublished: post.isPublished,
          }}
        />
      </div>
    </div>
  );
}
