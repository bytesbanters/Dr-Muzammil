import { NextRequest, NextResponse } from "next/server";
import { dbConnect } from "@/lib/db";
import { Appointment } from "@/models/Appointment";
import { requireSession } from "@/lib/session";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { session, guard } = await requireSession();
  if (guard) return guard;

  const { id } = await params;
  await dbConnect();
  const appointment = await Appointment.findById(id).lean();
  if (!appointment) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const isOwner = appointment.patientEmail === session!.user.email?.toLowerCase();
  if (!isOwner && session!.user.role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  return NextResponse.json({ ...appointment, _id: String(appointment._id) });
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { session, guard } = await requireSession();
  if (guard) return guard;

  const { id } = await params;
  await dbConnect();
  const appointment = await Appointment.findById(id);
  if (!appointment) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const isOwner = appointment.patientEmail === session!.user.email?.toLowerCase();
  if (!isOwner && session!.user.role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await request.json().catch(() => ({}));

  if (session!.user.role === "admin" && typeof body.adminNote === "string") {
    appointment.adminNote = body.adminNote;
  }

  await appointment.save();
  return NextResponse.json({ ...appointment.toObject(), _id: String(appointment._id) });
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { session, guard } = await requireSession();
  if (guard) return guard;

  const { id } = await params;
  await dbConnect();
  const appointment = await Appointment.findById(id);
  if (!appointment) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const isOwner = appointment.patientEmail === session!.user.email?.toLowerCase();
  const isAdmin = session!.user.role === "admin";
  if (!isOwner && !isAdmin) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  if (isOwner && !isAdmin && appointment.status !== "pending") {
    return NextResponse.json(
      { error: "Only pending appointments can be cancelled." },
      { status: 400 }
    );
  }

  appointment.status = "cancelled";
  await appointment.save();
  return NextResponse.json({ success: true });
}
