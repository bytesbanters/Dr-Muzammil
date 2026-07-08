import { z } from "zod";

export const createAppointmentSchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  startTime: z.string().regex(/^\d{2}:\d{2}$/),
  endTime: z.string().regex(/^\d{2}:\d{2}$/),
  patientName: z.string().trim().min(2, "Please enter your full name"),
  patientPhone: z.string().trim().optional().or(z.literal("")),
  reason: z.string().trim().min(10, "Please describe your concern (at least 10 characters)"),
});

export type CreateAppointmentInput = z.infer<typeof createAppointmentSchema>;
