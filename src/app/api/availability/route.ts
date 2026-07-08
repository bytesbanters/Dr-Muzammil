import { NextRequest, NextResponse } from "next/server";
import { dbConnect, isDbConfigured } from "@/lib/db";
import { Availability } from "@/models/Availability";
import { getOrCreateAvailability } from "@/lib/availability";
import { availabilitySchema } from "@/lib/validations/availability";
import { requireAdmin } from "@/lib/session";
import { BOOTSTRAP_ADMIN_EMAIL } from "@/lib/constants";

export async function GET() {
  if (!isDbConfigured()) {
    return NextResponse.json(
      { error: "Database not configured yet." },
      { status: 503 }
    );
  }
  const doc = await getOrCreateAvailability();
  return NextResponse.json(doc);
}

export async function PUT(request: NextRequest) {
  const guard = await requireAdmin();
  if (guard) return guard;

  const body = await request.json().catch(() => null);
  const parsed = availabilitySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid input" },
      { status: 400 }
    );
  }

  await dbConnect();
  const doc = await Availability.findOneAndUpdate(
    { ownerEmail: BOOTSTRAP_ADMIN_EMAIL },
    { $set: parsed.data },
    { new: true, upsert: true }
  );

  return NextResponse.json(doc);
}
