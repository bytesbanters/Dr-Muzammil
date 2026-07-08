import { NextRequest, NextResponse } from "next/server";
import { dbConnect, isDbConfigured } from "@/lib/db";
import { Appointment } from "@/models/Appointment";
import { createAppointmentSchema } from "@/lib/validations/appointment";
import { requireSession } from "@/lib/session";
import { auth } from "@/lib/auth";
import { rateLimit, getClientIp } from "@/lib/rate-limit";
import { sendAppointmentRequestedEmail } from "@/lib/notifications";

export async function GET(request: NextRequest) {
  const { session, guard } = await requireSession();
  if (guard) return guard;

  await dbConnect();

  const status = request.nextUrl.searchParams.get("status");
  const filter: Record<string, unknown> =
    session!.user.role === "admin" ? {} : { patientEmail: session!.user.email?.toLowerCase() };
  if (status) filter.status = status;

  const appointments = await Appointment.find(filter).sort({ createdAt: -1 }).lean();
  return NextResponse.json(appointments.map((a) => ({ ...a, _id: String(a._id) })));
}

export async function POST(request: NextRequest) {
  if (!isDbConfigured()) {
    return NextResponse.json({ error: "Database not configured yet." }, { status: 503 });
  }

  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Please sign in to book an appointment." }, { status: 401 });
  }

  const ip = getClientIp(request);
  if (!rateLimit(`appointments:${ip}`, 5, 60_000)) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a moment and try again." },
      { status: 429 }
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = createAppointmentSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid input" },
      { status: 400 }
    );
  }

  await dbConnect();

  const { date, startTime, endTime, patientName, patientPhone, reason } = parsed.data;

  // Re-check the slot is still free right before writing, to close the race
  // window between the client fetching slots and submitting the request.
  const conflict = await Appointment.findOne({
    date,
    startTime,
    status: { $in: ["pending", "approved"] },
  });
  if (conflict) {
    return NextResponse.json(
      { error: "That slot was just taken. Please choose another time." },
      { status: 409 }
    );
  }

  let appointment;
  try {
    appointment = await Appointment.create({
      patientId: session.user.id,
      patientEmail: session.user.email!.toLowerCase(),
      patientName,
      patientPhone: patientPhone || undefined,
      date,
      startTime,
      endTime,
      reason,
    });
  } catch (err: unknown) {
    if ((err as { code?: number }).code === 11000) {
      return NextResponse.json(
        { error: "That slot was just taken. Please choose another time." },
        { status: 409 }
      );
    }
    throw err;
  }

  const emailSent = await sendAppointmentRequestedEmail(appointment);

  return NextResponse.json(
    { ...appointment.toObject(), _id: String(appointment._id), emailSent },
    { status: 201 }
  );
}
