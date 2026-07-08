import { NextRequest, NextResponse } from "next/server";
import { dbConnect, isDbConfigured } from "@/lib/db";
import { BlogPost } from "@/models/BlogPost";
import { blogPostSchema } from "@/lib/validations/misc";
import { requireAdmin } from "@/lib/session";
import { getBlogPosts } from "@/lib/content";
import { slugify } from "@/lib/utils";

export async function GET(request: NextRequest) {
  const includeAll = request.nextUrl.searchParams.get("all") === "true";
  if (includeAll) {
    const guard = await requireAdmin();
    if (guard) return guard;
  }
  const posts = await getBlogPosts({ publishedOnly: !includeAll });
  return NextResponse.json(posts);
}

export async function POST(request: NextRequest) {
  const guard = await requireAdmin();
  if (guard) return guard;

  if (!isDbConfigured()) {
    return NextResponse.json({ error: "Database not configured yet." }, { status: 503 });
  }

  const body = await request.json().catch(() => null);
  const parsed = blogPostSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid input" },
      { status: 400 }
    );
  }

  await dbConnect();
  const { isPublished, slug, ...rest } = parsed.data;
  try {
    const post = await BlogPost.create({
      ...rest,
      slug: slug || slugify(rest.title),
      isPublished,
      publishedAt: isPublished ? new Date() : undefined,
    });
    return NextResponse.json(post, { status: 201 });
  } catch (err: unknown) {
    if ((err as { code?: number }).code === 11000) {
      return NextResponse.json({ error: "A post with that slug already exists." }, { status: 409 });
    }
    throw err;
  }
}
