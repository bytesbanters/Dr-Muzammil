"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { postJSON } from "@/lib/fetchers";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input, Textarea, FormField } from "@/components/ui/Input";
import { ImageUpload } from "@/components/ui/ImageUpload";
import { Save } from "@/components/icons";

export type BlogFormValues = {
  title: string;
  slug?: string;
  excerpt: string;
  content: string;
  coverImage: string;
  tags: string[];
  isPublished: boolean;
};

export function BlogEditor({
  initial,
  postId,
}: {
  initial?: Partial<BlogFormValues>;
  postId?: string;
}) {
  const router = useRouter();
  const [values, setValues] = useState<BlogFormValues>({
    title: initial?.title || "",
    slug: initial?.slug || "",
    excerpt: initial?.excerpt || "",
    content: initial?.content || "",
    coverImage: initial?.coverImage || "",
    tags: initial?.tags || [],
    isPublished: initial?.isPublished ?? false,
  });
  const [tagsText, setTagsText] = useState((initial?.tags || []).join(", "));
  const [saving, setSaving] = useState(false);

  function set<K extends keyof BlogFormValues>(key: K, value: BlogFormValues[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSave(publish?: boolean) {
    setSaving(true);
    const payload = {
      ...values,
      tags: tagsText.split(",").map((t) => t.trim()).filter(Boolean),
      isPublished: publish ?? values.isPublished,
    };
    try {
      if (postId) {
        await postJSON(`/api/blog/${postId}`, payload, "PATCH");
      } else {
        await postJSON("/api/blog", payload, "POST");
      }
      toast.success("Post saved");
      router.push("/admin/blog");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Couldn't save this post.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Card>
      <div className="space-y-5">
        <FormField label="Title" htmlFor="title">
          <Input id="title" value={values.title} onChange={(e) => set("title", e.target.value)} />
        </FormField>
        <FormField label="Slug (optional — auto-generated from title if blank)" htmlFor="slug">
          <Input id="slug" value={values.slug} onChange={(e) => set("slug", e.target.value)} />
        </FormField>
        <FormField label="Excerpt" htmlFor="excerpt">
          <Textarea id="excerpt" rows={2} value={values.excerpt} onChange={(e) => set("excerpt", e.target.value)} />
        </FormField>
        <ImageUpload label="Cover Image" value={values.coverImage} onChange={(url) => set("coverImage", url)} />
        <FormField label="Tags (comma separated)" htmlFor="tags">
          <Input id="tags" value={tagsText} onChange={(e) => setTagsText(e.target.value)} />
        </FormField>
        <FormField label="Content (Markdown supported)" htmlFor="content">
          <Textarea id="content" rows={14} className="font-mono text-xs" value={values.content} onChange={(e) => set("content", e.target.value)} />
        </FormField>
      </div>

      <div className="mt-6 flex gap-3">
        <Button variant="outline" loading={saving} onClick={() => handleSave(false)}>
          <Save className="size-4" />
          Save Draft
        </Button>
        <Button variant="primary" loading={saving} onClick={() => handleSave(true)}>
          Publish
        </Button>
      </div>
    </Card>
  );
}
