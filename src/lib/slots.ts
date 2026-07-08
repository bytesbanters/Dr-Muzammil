export type TimeRange = { start: string; end: string };
export type DaySchedule = { day: number; isOpen: boolean; ranges: TimeRange[] };
export type ExistingAppointment = { date: string; startTime: string; endTime: string };
export type Slot = { startTime: string; endTime: string; isBooked: boolean };

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

function toHHMM(minutes: number): string {
  const h = Math.floor(minutes / 60)
    .toString()
    .padStart(2, "0");
  const m = (minutes % 60).toString().padStart(2, "0");
  return `${h}:${m}`;
}

/** Returns the day-of-week (0=Sunday..6=Saturday) for a "YYYY-MM-DD" date
 * string, computed in a timezone-agnostic way (no Date/UTC parsing pitfalls). */
export function dayOfWeekFromDateString(date: string): number {
  const [y, m, d] = date.split("-").map(Number);
  // Using Date.UTC avoids local-timezone shifting the calendar date.
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

/** Computes bookable time slots for a single date, given the doctor's weekly
 * template, a set of off-days, and existing appointments that block slots.
 * Pure function — no I/O, no Date-based DST exposure (plain minute math). */
export function computeSlotsForDate({
  date,
  weeklySchedule,
  offDays,
  slotDurationMinutes,
  bufferMinutes,
  existingAppointments,
}: {
  date: string;
  weeklySchedule: DaySchedule[];
  offDays: Set<string>;
  slotDurationMinutes: number;
  bufferMinutes: number;
  existingAppointments: ExistingAppointment[];
}): Slot[] {
  if (offDays.has(date)) return [];

  const dow = dayOfWeekFromDateString(date);
  const daySchedule = weeklySchedule.find((d) => d.day === dow);
  if (!daySchedule || !daySchedule.isOpen || !daySchedule.ranges?.length) return [];

  const step = slotDurationMinutes + bufferMinutes;
  const bookedRanges = existingAppointments
    .filter((a) => a.date === date)
    .map((a) => ({ start: toMinutes(a.startTime), end: toMinutes(a.endTime) }));

  const slots: Slot[] = [];

  for (const range of daySchedule.ranges) {
    const rangeStart = toMinutes(range.start);
    const rangeEnd = toMinutes(range.end);

    for (let start = rangeStart; start + slotDurationMinutes <= rangeEnd; start += step) {
      const end = start + slotDurationMinutes;
      const isBooked = bookedRanges.some((b) => start < b.end && end > b.start);
      slots.push({ startTime: toHHMM(start), endTime: toHHMM(end), isBooked });
    }
  }

  return slots;
}

/** Computes bookable slots across an inclusive date range, returning a
 * day-keyed map — used by the SlotPicker calendar. */
export function computeSlotsForRange({
  startDate,
  endDate,
  weeklySchedule,
  offDays,
  slotDurationMinutes,
  bufferMinutes,
  existingAppointments,
}: {
  startDate: string;
  endDate: string;
  weeklySchedule: DaySchedule[];
  offDays: Set<string>;
  slotDurationMinutes: number;
  bufferMinutes: number;
  existingAppointments: ExistingAppointment[];
}): Record<string, Slot[]> {
  const result: Record<string, Slot[]> = {};
  const [sy, sm, sd] = startDate.split("-").map(Number);
  const [ey, em, ed] = endDate.split("-").map(Number);
  const cursor = new Date(Date.UTC(sy, sm - 1, sd));
  const end = new Date(Date.UTC(ey, em - 1, ed));

  while (cursor.getTime() <= end.getTime()) {
    const dateStr = cursor.toISOString().slice(0, 10);
    result[dateStr] = computeSlotsForDate({
      date: dateStr,
      weeklySchedule,
      offDays,
      slotDurationMinutes,
      bufferMinutes,
      existingAppointments,
    });
    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }

  return result;
}
