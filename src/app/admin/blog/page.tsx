"use client";

import Link from "next/link";
import useSWR from "swr";
import { toast } from "sonner";
import { postJSON } from "@/lib/fetchers";
import { formatDate } from "@/lib/utils";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Plus, Pencil, Trash2, FileText } from "@/components/icons";

type Post = {
  _id: string;
  title: string;
  slug: string;
  isPublished: boolean;
  publishedAt?: string;
  createdAt: string;
};

export default function AdminBlogPage() {
  const { data: posts, mutate } = useSWR<Post[]>("/api/blog?all=true");

  async function handleDelete(id: string) {
    if (!confirm("Delete this post? This cannot be undone.")) return;
    try {
      await postJSON(`/api/blog/${id}`, {}, "DELETE");
      toast.success("Post deleted");
      mutate();
    } catch {
      toast.error("Couldn't delete this post.");
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink">Blog Posts</h1>
          <p className="mt-1 text-sm text-muted">Create and manage articles shown on the Blog page.</p>
        </div>
        <Link href="/admin/blog/new">
          <Button variant="primary">
            <Plus className="size-4" />
            New Post
          </Button>
        </Link>
      </div>

      <div className="mt-6 space-y-3">
        {!posts?.length && (
          <Card className="flex flex-col items-center py-16 text-center">
            <FileText className="size-10 text-muted-light" />
            <p className="mt-4 text-sm text-muted">No posts yet.</p>
          </Card>
        )}

        {posts?.map((post) => (
          <Card key={post._id} className="flex items-center justify-between gap-4">
            <div>
              <p className="font-semibold text-ink">{post.title}</p>
              <div className="mt-1 flex items-center gap-2 text-xs text-muted">
                <Badge variant={post.isPublished ? "success" : "neutral"}>
                  {post.isPublished ? "Published" : "Draft"}
                </Badge>
                <span>{formatDate(post.publishedAt || post.createdAt)}</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Link href={`/admin/blog/${post._id}/edit`}>
                <Button variant="outline" size="sm">
                  <Pencil className="size-3.5" />
                  Edit
                </Button>
              </Link>
              <Button variant="ghost" size="sm" onClick={() => handleDelete(post._id)}>
                <Trash2 className="size-3.5 text-danger" />
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
