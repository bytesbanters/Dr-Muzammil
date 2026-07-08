import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/db";
import { OffDay } from "@/models/OffDay";
import { requireAdmin } from "@/lib/session";

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const guard = await requireAdmin();
  if (guard) return guard;

  const { id } = await params;
  await dbConnect();
  await OffDay.findByIdAndDelete(id);
  return NextResponse.json({ success: true });
}
