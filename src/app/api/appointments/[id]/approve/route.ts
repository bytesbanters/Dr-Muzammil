import { NextRequest, NextResponse } from "next/server";
import { dbConnect } from "@/lib/db";
import { Appointment } from "@/models/Appointment";
import { requireAdmin } from "@/lib/session";
import { generateJitsiRoom } from "@/lib/jitsi";
import { sendAppointmentApprovedEmails } from "@/lib/notifications";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const guard = await requireAdmin();
  if (guard) return guard;

  const { id } = await params;
  const body = await request.json().catch(() => ({}));

  await dbConnect();
  const appointment = await Appointment.findById(id);
  if (!appointment) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const { roomId, link } = generateJitsiRoom();
  appointment.status = "approved";
  appointment.jitsiRoomId = roomId;
  appointment.jitsiLink = link;
  if (typeof body.adminNote === "string") appointment.adminNote = body.adminNote;
  await appointment.save();

  const emailSent = await sendAppointmentApprovedEmails(appointment);

  return NextResponse.json({ ...appointment.toObject(), _id: String(appointment._id), emailSent });
}
