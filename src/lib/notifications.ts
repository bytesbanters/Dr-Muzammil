import { isResendConfigured, sendEmail } from "@/lib/resend";
import { getSiteSettings } from "@/lib/content";
import QueryReceivedAdmin from "@/emails/QueryReceivedAdmin";
import QueryReceivedPatient from "@/emails/QueryReceivedPatient";
import AppointmentRequested from "@/emails/AppointmentRequested";
import AppointmentApproved from "@/emails/AppointmentApproved";
import AppointmentRejected from "@/emails/AppointmentRejected";

type QueryDoc = {
  name: string;
  email: string;
  subject?: string;
  message: string;
};

type AppointmentDoc = {
  patientName: string;
  patientEmail: string;
  date: string;
  startTime: string;
  reason: string;
  jitsiLink?: string;
  adminNote?: string;
};

/** Sends the "new contact query" notification to the doctor/admin, plus an
 * optional acknowledgment to the submitter. Never throws — email failures
 * must not block the underlying query from being saved. */
export async function sendQueryReceivedEmails(query: QueryDoc): Promise<boolean> {
  if (!isResendConfigured()) return false;
  const { siteName, notificationEmail } = await getSiteSettings();

  const results = await Promise.allSettled([
    sendEmail({
      to: notificationEmail,
      subject: `New query from ${query.name}`,
      react: QueryReceivedAdmin({ query, siteName }),
      fromName: siteName,
    }),
    query.email
      ? sendEmail({
          to: query.email,
          subject: "We received your message",
          react: QueryReceivedPatient({ query, siteName }),
          fromName: siteName,
        })
      : Promise.resolve(null),
  ]);

  return results.every((r) => r.status === "fulfilled");
}

export async function sendAppointmentRequestedEmail(appointment: AppointmentDoc): Promise<boolean> {
  if (!isResendConfigured()) return false;
  const { siteName, notificationEmail } = await getSiteSettings();
  return sendEmail({
    to: notificationEmail,
    subject: `New appointment request from ${appointment.patientName}`,
    react: AppointmentRequested({ appointment, siteName }),
    fromName: siteName,
  });
}

export async function sendAppointmentApprovedEmails(appointment: AppointmentDoc): Promise<boolean> {
  if (!isResendConfigured()) return false;
  const { siteName, notificationEmail } = await getSiteSettings();
  const results = await Promise.allSettled([
    sendEmail({
      to: appointment.patientEmail,
      subject: "Your appointment is confirmed",
      react: AppointmentApproved({ appointment, siteName }),
      fromName: siteName,
    }),
    sendEmail({
      to: notificationEmail,
      subject: `Appointment confirmed with ${appointment.patientName}`,
      react: AppointmentApproved({ appointment, siteName }),
      fromName: siteName,
    }),
  ]);
  return results.every((r) => r.status === "fulfilled");
}

export async function sendAppointmentRejectedEmail(appointment: AppointmentDoc): Promise<boolean> {
  if (!isResendConfigured()) return false;
  const { siteName } = await getSiteSettings();
  return sendEmail({
    to: appointment.patientEmail,
    subject: "Update on your appointment request",
    react: AppointmentRejected({ appointment, siteName }),
    fromName: siteName,
  });
}
