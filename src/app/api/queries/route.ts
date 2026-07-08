import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { dbConnect, isDbConfigured } from "@/lib/db";
import { ContactQuery } from "@/models/ContactQuery";
import { contactQuerySchema } from "@/lib/validations/query";
import { rateLimit, getClientIp } from "@/lib/rate-limit";
import { requireAdmin } from "@/lib/session";
import { sendQueryReceivedEmails } from "@/lib/notifications";

export async function POST(request: NextRequest) {
  if (!isDbConfigured()) {
    return NextResponse.json(
      { error: "The database isn't configured yet. Please try again later." },
      { status: 503 }
    );
  }

  const ip = getClientIp(request);
  if (!rateLimit(`queries:${ip}`, 5, 60_000)) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a moment and try again." },
      { status: 429 }
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = contactQuerySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid input" },
      { status: 400 }
    );
  }

  await dbConnect();

  const session = await auth();
  const query = await ContactQuery.create({
    ...parsed.data,
    userId: session?.user?.id || undefined,
  });

  const emailSent = await sendQueryReceivedEmails(query);

  return NextResponse.json({ success: true, id: String(query._id), emailSent }, { status: 201 });
}

export async function GET(request: NextRequest) {
  const guard = await requireAdmin();
  if (guard) return guard;

  await dbConnect();

  const status = request.nextUrl.searchParams.get("status");
  const filter = status ? { status } : {};
  const queries = await ContactQuery.find(filter).sort({ createdAt: -1 }).lean();

  return NextResponse.json(
    queries.map((q) => ({ ...q, _id: String(q._id) }))
  );
}
