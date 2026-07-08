import { dbConnect } from "@/lib/db";
import { Availability } from "@/models/Availability";
import { BOOTSTRAP_ADMIN_EMAIL, CLINIC_TIMEZONE } from "@/lib/constants";

const DEFAULT_WEEKLY_SCHEDULE = [
  { day: 0, isOpen: false, ranges: [] },
  { day: 1, isOpen: true, ranges: [{ start: "09:00", end: "17:00" }] },
  { day: 2, isOpen: true, ranges: [{ start: "09:00", end: "17:00" }] },
  { day: 3, isOpen: true, ranges: [{ start: "09:00", end: "17:00" }] },
  { day: 4, isOpen: true, ranges: [{ start: "09:00", end: "17:00" }] },
  { day: 5, isOpen: true, ranges: [{ start: "09:00", end: "13:00" }] },
  { day: 6, isOpen: false, ranges: [] },
];

/** Fetches the (singleton) Availability document, creating a sensible
 * Mon-Fri 9-5 / Sat half-day default on first access so the booking flow
 * always has something to render even before the admin configures it. */
export async function getOrCreateAvailability() {
  await dbConnect();
  let doc = await Availability.findOne({ ownerEmail: BOOTSTRAP_ADMIN_EMAIL });
  if (!doc) {
    doc = await Availability.create({
      ownerEmail: BOOTSTRAP_ADMIN_EMAIL,
      timezone: CLINIC_TIMEZONE,
      weeklySchedule: DEFAULT_WEEKLY_SCHEDULE,
      slotDurationMinutes: 30,
      bufferMinutes: 0,
    });
  }
  return doc;
}
