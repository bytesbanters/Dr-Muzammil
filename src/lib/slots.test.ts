import { describe, it, expect } from "vitest";
import { computeSlotsForDate, dayOfWeekFromDateString, computeSlotsForRange } from "@/lib/slots";

const weeklySchedule = [
  { day: 0, isOpen: false, ranges: [] }, // Sunday
  { day: 1, isOpen: true, ranges: [{ start: "09:00", end: "12:00" }] }, // Monday
  { day: 2, isOpen: true, ranges: [{ start: "09:00", end: "11:00" }, { start: "14:00", end: "16:00" }] },
  { day: 3, isOpen: false, ranges: [] },
  { day: 4, isOpen: true, ranges: [{ start: "09:00", end: "10:00" }] },
  { day: 5, isOpen: false, ranges: [] },
  { day: 6, isOpen: false, ranges: [] },
];

describe("dayOfWeekFromDateString", () => {
  it("returns correct day of week without local-timezone drift", () => {
    // 2026-07-06 is a Monday
    expect(dayOfWeekFromDateString("2026-07-06")).toBe(1);
    // 2026-07-05 is a Sunday
    expect(dayOfWeekFromDateString("2026-07-05")).toBe(0);
  });
});

describe("computeSlotsForDate", () => {
  it("returns empty slots for a closed day", () => {
    const slots = computeSlotsForDate({
      date: "2026-07-05", // Sunday, closed
      weeklySchedule,
      offDays: new Set(),
      slotDurationMinutes: 30,
      bufferMinutes: 0,
      existingAppointments: [],
    });
    expect(slots).toEqual([]);
  });

  it("returns empty slots for an explicit off-day even if normally open", () => {
    const slots = computeSlotsForDate({
      date: "2026-07-06", // Monday, normally open
      weeklySchedule,
      offDays: new Set(["2026-07-06"]),
      slotDurationMinutes: 30,
      bufferMinutes: 0,
      existingAppointments: [],
    });
    expect(slots).toEqual([]);
  });

  it("generates correctly spaced slots for a single range", () => {
    const slots = computeSlotsForDate({
      date: "2026-07-06", // Monday 09:00-12:00
      weeklySchedule,
      offDays: new Set(),
      slotDurationMinutes: 30,
      bufferMinutes: 0,
      existingAppointments: [],
    });
    expect(slots).toHaveLength(6);
    expect(slots[0]).toEqual({ startTime: "09:00", endTime: "09:30", isBooked: false });
    expect(slots[5]).toEqual({ startTime: "11:30", endTime: "12:00", isBooked: false });
  });

  it("respects buffer minutes between slots", () => {
    const slots = computeSlotsForDate({
      date: "2026-07-09", // Thursday 09:00-10:00
      weeklySchedule,
      offDays: new Set(),
      slotDurationMinutes: 20,
      bufferMinutes: 10,
      existingAppointments: [],
    });
    // step = 30min; 09:00-09:20, 09:30-09:50 fit; 10:00-10:20 would exceed range end
    expect(slots.map((s) => s.startTime)).toEqual(["09:00", "09:30"]);
  });

  it("handles multiple ranges (split shifts) in one day", () => {
    const slots = computeSlotsForDate({
      date: "2026-07-07", // Tuesday: 09-11 and 14-16
      weeklySchedule,
      offDays: new Set(),
      slotDurationMinutes: 60,
      bufferMinutes: 0,
      existingAppointments: [],
    });
    expect(slots.map((s) => s.startTime)).toEqual(["09:00", "10:00", "14:00", "15:00"]);
  });

  it("marks overlapping existing appointments as booked", () => {
    const slots = computeSlotsForDate({
      date: "2026-07-06",
      weeklySchedule,
      offDays: new Set(),
      slotDurationMinutes: 30,
      bufferMinutes: 0,
      existingAppointments: [{ date: "2026-07-06", startTime: "10:00", endTime: "10:30" }],
    });
    const booked = slots.filter((s) => s.isBooked);
    expect(booked).toHaveLength(1);
    expect(booked[0].startTime).toBe("10:00");
  });

  it("does not block slots on other dates", () => {
    const slots = computeSlotsForDate({
      date: "2026-07-06",
      weeklySchedule,
      offDays: new Set(),
      slotDurationMinutes: 30,
      bufferMinutes: 0,
      existingAppointments: [{ date: "2026-07-13", startTime: "09:00", endTime: "09:30" }],
    });
    expect(slots.every((s) => !s.isBooked)).toBe(true);
  });
});

describe("computeSlotsForRange", () => {
  it("returns a day-keyed map covering the inclusive range", () => {
    const result = computeSlotsForRange({
      startDate: "2026-07-05",
      endDate: "2026-07-07",
      weeklySchedule,
      offDays: new Set(),
      slotDurationMinutes: 60,
      bufferMinutes: 0,
      existingAppointments: [],
    });
    expect(Object.keys(result)).toEqual(["2026-07-05", "2026-07-06", "2026-07-07"]);
    expect(result["2026-07-05"]).toEqual([]); // Sunday closed
    expect(result["2026-07-06"].length).toBeGreaterThan(0); // Monday open
  });
});
