import { BlogEditor } from "@/components/admin/BlogEditor";

export default function NewBlogPostPage() {
  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">New Post</h1>
      <div className="mt-6">
        <BlogEditor />
      </div>
    </div>
  );
}
