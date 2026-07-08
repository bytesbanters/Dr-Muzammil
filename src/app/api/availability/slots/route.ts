import { NextRequest, NextResponse } from "next/server";
import { dbConnect, isDbConfigured } from "@/lib/db";
import { OffDay } from "@/models/OffDay";
import { Appointment } from "@/models/Appointment";
import { getOrCreateAvailability } from "@/lib/availability";
import { computeSlotsForRange } from "@/lib/slots";
import { BOOKING_WINDOW_DAYS } from "@/lib/constants";

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

function addDays(dateStr: string, days: number) {
  const d = new Date(`${dateStr}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export async function GET(request: NextRequest) {
  if (!isDbConfigured()) {
    return NextResponse.json({ error: "Database not configured yet." }, { status: 503 });
  }

  const start = request.nextUrl.searchParams.get("start") || todayStr();
  const end = request.nextUrl.searchParams.get("end") || addDays(start, BOOKING_WINDOW_DAYS);

  await dbConnect();

  const [availability, offDays, appointments] = await Promise.all([
    getOrCreateAvailability(),
    OffDay.find({ date: { $gte: start, $lte: end } }).lean(),
    Appointment.find({
      date: { $gte: start, $lte: end },
      status: { $in: ["pending", "approved"] },
    })
      .select("date startTime endTime")
      .lean(),
  ]);

  const slotsByDate = computeSlotsForRange({
    startDate: start,
    endDate: end,
    weeklySchedule: availability.weeklySchedule,
    offDays: new Set(offDays.map((d) => d.date)),
    slotDurationMinutes: availability.slotDurationMinutes,
    bufferMinutes: availability.bufferMinutes,
    existingAppointments: appointments,
  });

  return NextResponse.json({
    timezone: availability.timezone,
    slotDurationMinutes: availability.slotDurationMinutes,
    slots: slotsByDate,
  });
}
