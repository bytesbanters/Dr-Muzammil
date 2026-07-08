import { NextRequest, NextResponse } from "next/server";
import { dbConnect } from "@/lib/db";
import { ContentSection, CONTENT_SECTIONS, type ContentSectionName } from "@/models/ContentSection";
import { requireAdmin } from "@/lib/session";
import { getContent } from "@/lib/content";
import { auth } from "@/lib/auth";

function isValidSection(section: string): section is ContentSectionName {
  return (CONTENT_SECTIONS as readonly string[]).includes(section);
}

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ section: string }> }
) {
  const { section } = await params;
  if (!isValidSection(section)) {
    return NextResponse.json({ error: "Unknown section" }, { status: 404 });
  }
  const data = await getContent(section);
  return NextResponse.json(data);
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ section: string }> }
) {
  const guard = await requireAdmin();
  if (guard) return guard;

  const { section } = await params;
  if (!isValidSection(section)) {
    return NextResponse.json({ error: "Unknown section" }, { status: 404 });
  }

  const data = await request.json().catch(() => null);
  if (!data || typeof data !== "object") {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }

  await dbConnect();
  const session = await auth();
  const doc = await ContentSection.findOneAndUpdate(
    { section },
    { $set: { data, updatedBy: session?.user?.email } },
    { new: true, upsert: true }
  );

  return NextResponse.json(doc.data);
}
