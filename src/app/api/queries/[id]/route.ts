import { NextRequest, NextResponse } from "next/server";
import { dbConnect } from "@/lib/db";
import { ContactQuery } from "@/models/ContactQuery";
import { requireAdmin } from "@/lib/session";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const guard = await requireAdmin();
  if (guard) return guard;

  const { id } = await params;
  const body = await request.json().catch(() => ({}));
  const status = body.status;
  if (!["new", "read", "resolved"].includes(status)) {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }

  await dbConnect();
  const query = await ContactQuery.findByIdAndUpdate(id, { $set: { status } }, { new: true });
  if (!query) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(query);
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const guard = await requireAdmin();
  if (guard) return guard;

  const { id } = await params;
  await dbConnect();
  await ContactQuery.findByIdAndDelete(id);
  return NextResponse.json({ success: true });
}
