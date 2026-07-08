import { NextRequest, NextResponse } from "next/server";
import { dbConnect, isDbConfigured } from "@/lib/db";
import { Testimonial } from "@/models/Testimonial";
import { testimonialSchema } from "@/lib/validations/misc";
import { requireAdmin } from "@/lib/session";
import { getTestimonials } from "@/lib/content";

export async function GET(request: NextRequest) {
  const includeAll = request.nextUrl.searchParams.get("all") === "true";
  if (includeAll) {
    const guard = await requireAdmin();
    if (guard) return guard;
  }
  const testimonials = await getTestimonials({ publishedOnly: !includeAll });
  return NextResponse.json(testimonials);
}

export async function POST(request: NextRequest) {
  const guard = await requireAdmin();
  if (guard) return guard;

  if (!isDbConfigured()) {
    return NextResponse.json({ error: "Database not configured yet." }, { status: 503 });
  }

  const body = await request.json().catch(() => null);
  const parsed = testimonialSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid input" },
      { status: 400 }
    );
  }

  await dbConnect();
  const testimonial = await Testimonial.create(parsed.data);
  return NextResponse.json(testimonial, { status: 201 });
}
