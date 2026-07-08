import { Text, Button, Section } from "@react-email/components";
import * as React from "react";
import { EmailShell } from "@/emails/layout/EmailShell";
import { formatDate, formatTime12h } from "@/lib/utils";

type AppointmentInfo = {
  patientName: string;
  date: string;
  startTime: string;
  adminNote?: string;
};

export default function AppointmentRejected({
  appointment,
  siteName,
}: {
  appointment: AppointmentInfo;
  siteName?: string;
}) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  return (
    <EmailShell
      previewText="Update on your appointment request"
      heading="Appointment Request Update"
      siteName={siteName}
    >
      <Text style={{ fontSize: "14px", color: "#334155" }}>Hi {appointment.patientName},</Text>
      <Text style={{ fontSize: "14px", color: "#334155" }}>
        Unfortunately we&apos;re unable to confirm your requested appointment for{" "}
        {formatDate(appointment.date)} at {formatTime12h(appointment.startTime)}.
      </Text>
      {appointment.adminNote && (
        <Text style={{ fontSize: "14px", color: "#334155" }}>{appointment.adminNote}</Text>
      )}
      <Text style={{ fontSize: "14px", color: "#334155" }}>
        Please feel free to request another available time.
      </Text>
      <Section style={{ marginTop: "12px" }}>
        <Button
          href={`${siteUrl}/book-appointment`}
          style={{
            backgroundColor: "#0f766e",
            color: "#ffffff",
            padding: "12px 24px",
            borderRadius: "999px",
            fontSize: "14px",
            fontWeight: 600,
          }}
        >
          Choose Another Time
        </Button>
      </Section>
    </EmailShell>
  );
}
