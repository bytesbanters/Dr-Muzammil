import { NextRequest, NextResponse } from "next/server";
import { dbConnect } from "@/lib/db";
import { BlogPost } from "@/models/BlogPost";
import { blogPostSchema } from "@/lib/validations/misc";
import { requireAdmin } from "@/lib/session";
import { slugify } from "@/lib/utils";

export async function GET(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const guard = await requireAdmin();
  if (guard) return guard;

  const { id } = await params;
  await dbConnect();
  const post = await BlogPost.findById(id).lean();
  if (!post) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ ...post, _id: String(post._id) });
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const guard = await requireAdmin();
  if (guard) return guard;

  const { id } = await params;
  const body = await request.json().catch(() => null);
  const parsed = blogPostSchema.partial().safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid input" },
      { status: 400 }
    );
  }

  await dbConnect();
  const post = await BlogPost.findById(id);
  if (!post) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const wasPublished = post.isPublished;
  Object.assign(post, parsed.data);
  if (parsed.data.slug === "") post.slug = slugify(post.title);
  if (parsed.data.isPublished && !wasPublished) post.publishedAt = new Date();

  await post.save();
  return NextResponse.json(post);
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const guard = await requireAdmin();
  if (guard) return guard;

  const { id } = await params;
  await dbConnect();
  await BlogPost.findByIdAndDelete(id);
  return NextResponse.json({ success: true });
}
