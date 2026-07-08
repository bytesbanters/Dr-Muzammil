import { NextRequest, NextResponse } from "next/server";
import { dbConnect } from "@/lib/db";
import { AdminEmail } from "@/models/AdminEmail";
import { User } from "@/models/User";
import { requireAdmin } from "@/lib/session";
import { BOOTSTRAP_ADMIN_EMAIL } from "@/lib/constants";

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ email: string }> }
) {
  const guard = await requireAdmin();
  if (guard) return guard;

  const { email: rawEmail } = await params;
  const email = decodeURIComponent(rawEmail).toLowerCase();

  if (email === BOOTSTRAP_ADMIN_EMAIL) {
    return NextResponse.json(
      { error: "The bootstrap super-admin cannot be removed." },
      { status: 400 }
    );
  }

  await dbConnect();

  const adminCount = await AdminEmail.countDocuments();
  if (adminCount <= 1) {
    return NextResponse.json({ error: "At least one admin must remain." }, { status: 400 });
  }

  await AdminEmail.deleteOne({ email });
  await User.updateOne({ email }, { $set: { role: "patient" } });

  return NextResponse.json({ success: true });
}
