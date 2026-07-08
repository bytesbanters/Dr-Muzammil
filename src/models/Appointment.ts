import { Schema, model, models, type InferSchemaType } from "mongoose";
import { CLINIC_TIMEZONE } from "@/lib/constants";

const AppointmentSchema = new Schema(
  {
    patientId: { type: Schema.Types.ObjectId, ref: "User" },
    patientEmail: { type: String, required: true, lowercase: true },
    patientName: { type: String, required: true },
    patientPhone: { type: String },

    date: { type: String, required: true }, // "YYYY-MM-DD"
    startTime: { type: String, required: true }, // "HH:mm"
    endTime: { type: String, required: true },
    timezone: { type: String, default: CLINIC_TIMEZONE },

    reason: { type: String, required: true },

    status: {
      type: String,
      enum: ["pending", "approved", "rejected", "completed", "cancelled"],
      default: "pending",
    },

    jitsiRoomId: { type: String },
    jitsiLink: { type: String },
    adminNote: { type: String },
  },
  { timestamps: true, collection: "appointments" }
);

// Partial unique index: only one pending/approved appointment can hold a given date+startTime slot.
AppointmentSchema.index(
  { date: 1, startTime: 1 },
  {
    unique: true,
    partialFilterExpression: { status: { $in: ["pending", "approved"] } },
  }
);

AppointmentSchema.index({ patientEmail: 1, createdAt: -1 });
AppointmentSchema.index({ status: 1, createdAt: -1 });

export type AppointmentDoc = InferSchemaType<typeof AppointmentSchema>;

export const Appointment = models.Appointment || model("Appointment", AppointmentSchema);
