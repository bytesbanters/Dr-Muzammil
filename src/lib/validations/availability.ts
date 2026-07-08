import { z } from "zod";

const timeRangeSchema = z.object({
  start: z.string().regex(/^\d{2}:\d{2}$/),
  end: z.string().regex(/^\d{2}:\d{2}$/),
});

const dayScheduleSchema = z.object({
  day: z.number().int().min(0).max(6),
  isOpen: z.boolean(),
  ranges: z.array(timeRangeSchema),
});

export const availabilitySchema = z.object({
  timezone: z.string().min(1),
  weeklySchedule: z.array(dayScheduleSchema).length(7),
  slotDurationMinutes: z.number().int().min(5).max(240),
  bufferMinutes: z.number().int().min(0).max(120),
});

export const offDaySchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  reason: z.string().optional(),
});

export type AvailabilityInput = z.infer<typeof availabilitySchema>;
export type OffDayInput = z.infer<typeof offDaySchema>;
