import { NextRequest, NextResponse } from "next/server";
import { dbConnect } from "@/lib/db";
import { AdminEmail } from "@/models/AdminEmail";
import { User } from "@/models/User";
import { addAdminSchema } from "@/lib/validations/misc";
import { requireAdmin } from "@/lib/session";
import { auth } from "@/lib/auth";

export async function GET() {
  const guard = await requireAdmin();
  if (guard) return guard;

  await dbConnect();
  const admins = await AdminEmail.find().sort({ createdAt: 1 }).lean();
  return NextResponse.json(admins.map((a) => ({ ...a, _id: String(a._id) })));
}

export async function POST(request: NextRequest) {
  const guard = await requireAdmin();
  if (guard) return guard;

  const body = await request.json().catch(() => null);
  const parsed = addAdminSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid input" },
      { status: 400 }
    );
  }

  const email = parsed.data.email.toLowerCase();
  await dbConnect();
  const session = await auth();

  const existing = await AdminEmail.findOne({ email });
  if (existing) {
    return NextResponse.json({ error: "That email is already an admin." }, { status: 409 });
  }

  const admin = await AdminEmail.create({ email, addedBy: session?.user?.email || "admin" });
  await User.updateOne({ email }, { $set: { role: "admin" } });

  return NextResponse.json(admin, { status: 201 });
}
