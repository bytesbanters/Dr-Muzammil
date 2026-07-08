import { Schema, model, models, type InferSchemaType } from "mongoose";
import { BOOTSTRAP_ADMIN_EMAIL, CLINIC_TIMEZONE } from "@/lib/constants";

const TimeRangeSchema = new Schema(
  {
    start: { type: String, required: true }, // "HH:mm"
    end: { type: String, required: true },
  },
  { _id: false }
);

const DayScheduleSchema = new Schema(
  {
    day: { type: Number, required: true, min: 0, max: 6 }, // 0 = Sunday
    isOpen: { type: Boolean, default: false },
    ranges: { type: [TimeRangeSchema], default: [] },
  },
  { _id: false }
);

const AvailabilitySchema = new Schema(
  {
    ownerEmail: { type: String, default: BOOTSTRAP_ADMIN_EMAIL, lowercase: true },
    timezone: { type: String, default: CLINIC_TIMEZONE },
    weeklySchedule: { type: [DayScheduleSchema], default: [] },
    slotDurationMinutes: { type: Number, default: 30 },
    bufferMinutes: { type: Number, default: 0 },
  },
  { timestamps: true, collection: "availability" }
);

export type AvailabilityDoc = InferSchemaType<typeof AvailabilitySchema>;

export const Availability = models.Availability || model("Availability", AvailabilitySchema);
