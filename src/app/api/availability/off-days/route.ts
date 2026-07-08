import { NextRequest, NextResponse } from "next/server";
import { dbConnect, isDbConfigured } from "@/lib/db";
import { OffDay } from "@/models/OffDay";
import { offDaySchema } from "@/lib/validations/availability";
import { requireAdmin } from "@/lib/session";

export async function GET(request: NextRequest) {
  if (!isDbConfigured()) return NextResponse.json([]);

  await dbConnect();
  const month = request.nextUrl.searchParams.get("month"); // "YYYY-MM"
  const filter = month ? { date: { $regex: `^${month}` } } : {};
  const docs = await OffDay.find(filter).sort({ date: 1 }).lean();
  return NextResponse.json(docs.map((d) => ({ ...d, _id: String(d._id) })));
}

export async function POST(request: NextRequest) {
  const guard = await requireAdmin();
  if (guard) return guard;

  const body = await request.json().catch(() => null);
  const parsed = offDaySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid input" },
      { status: 400 }
    );
  }

  await dbConnect();
  try {
    const doc = await OffDay.create(parsed.data);
    return NextResponse.json(doc, { status: 201 });
  } catch (err: unknown) {
    if ((err as { code?: number }).code === 11000) {
      return NextResponse.json({ error: "That date is already marked off." }, { status: 409 });
    }
    throw err;
  }
}
