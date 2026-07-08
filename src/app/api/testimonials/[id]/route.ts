import { NextRequest, NextResponse } from "next/server";
import { dbConnect } from "@/lib/db";
import { Testimonial } from "@/models/Testimonial";
import { testimonialSchema } from "@/lib/validations/misc";
import { requireAdmin } from "@/lib/session";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const guard = await requireAdmin();
  if (guard) return guard;

  const { id } = await params;
  const body = await request.json().catch(() => null);
  const parsed = testimonialSchema.partial().safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid input" },
      { status: 400 }
    );
  }

  await dbConnect();
  const testimonial = await Testimonial.findByIdAndUpdate(id, { $set: parsed.data }, { new: true });
  if (!testimonial) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(testimonial);
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const guard = await requireAdmin();
  if (guard) return guard;

  const { id } = await params;
  await dbConnect();
  await Testimonial.findByIdAndDelete(id);
  return NextResponse.json({ success: true });
}
