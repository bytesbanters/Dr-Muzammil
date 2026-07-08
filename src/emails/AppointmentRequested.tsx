import { Text, Button, Section } from "@react-email/components";
import * as React from "react";
import { EmailShell } from "@/emails/layout/EmailShell";
import { formatDate, formatTime12h } from "@/lib/utils";

type AppointmentInfo = {
  patientName: string;
  patientEmail: string;
  date: string;
  startTime: string;
  reason: string;
};

export default function AppointmentRequested({
  appointment,
  siteName,
}: {
  appointment: AppointmentInfo;
  siteName?: string;
}) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  return (
    <EmailShell
      previewText={`New appointment request from ${appointment.patientName}`}
      heading="New Appointment Request"
      siteName={siteName}
    >
      <Text style={{ fontSize: "14px", color: "#334155" }}>
        <strong>Patient:</strong> {appointment.patientName} ({appointment.patientEmail})
      </Text>
      <Text style={{ fontSize: "14px", color: "#334155" }}>
        <strong>Requested:</strong> {formatDate(appointment.date)} at{" "}
        {formatTime12h(appointment.startTime)}
      </Text>
      <Text style={{ fontSize: "14px", color: "#334155", whiteSpace: "pre-wrap" }}>
        <strong>Reason:</strong> {appointment.reason}
      </Text>
      <Section style={{ marginTop: "20px" }}>
        <Button
          href={`${siteUrl}/admin/appointments`}
          style={{
            backgroundColor: "#0f766e",
            color: "#ffffff",
            padding: "12px 24px",
            borderRadius: "999px",
            fontSize: "14px",
            fontWeight: 600,
          }}
        >
          Review Request
        </Button>
      </Section>
    </EmailShell>
  );
}
