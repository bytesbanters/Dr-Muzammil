import { Text, Button, Section } from "@react-email/components";
import * as React from "react";
import { EmailShell } from "@/emails/layout/EmailShell";
import { formatDate, formatTime12h } from "@/lib/utils";
import { CLINIC_TIMEZONE_LABEL } from "@/lib/constants";

type AppointmentInfo = {
  patientName: string;
  date: string;
  startTime: string;
  jitsiLink?: string;
  adminNote?: string;
};

export default function AppointmentApproved({
  appointment,
  siteName,
}: {
  appointment: AppointmentInfo;
  siteName?: string;
}) {
  return (
    <EmailShell
      previewText="Your appointment has been confirmed"
      heading="Appointment Confirmed"
      siteName={siteName}
    >
      <Text style={{ fontSize: "14px", color: "#334155" }}>Hi {appointment.patientName},</Text>
      <Text style={{ fontSize: "14px", color: "#334155" }}>
        Your appointment has been confirmed for{" "}
        <strong>
          {formatDate(appointment.date)} at {formatTime12h(appointment.startTime)}
        </strong>{" "}
        ({CLINIC_TIMEZONE_LABEL}).
      </Text>
      {appointment.adminNote && (
        <Text style={{ fontSize: "14px", color: "#334155" }}>
          <strong>Note from the doctor:</strong> {appointment.adminNote}
        </Text>
      )}
      {appointment.jitsiLink && (
        <>
          <Text style={{ fontSize: "14px", color: "#334155" }}>
            Join your video consultation using the button below at your scheduled time:
          </Text>
          <Section style={{ marginTop: "12px" }}>
            <Button
              href={appointment.jitsiLink}
              style={{
                backgroundColor: "#d97706",
                color: "#ffffff",
                padding: "12px 24px",
                borderRadius: "999px",
                fontSize: "14px",
                fontWeight: 600,
              }}
            >
              Join Video Consultation
            </Button>
          </Section>
          <Text style={{ fontSize: "12px", color: "#94a3b8", marginTop: "12px" }}>
            This link is private to your appointment — please don&apos;t share it.
          </Text>
        </>
      )}
    </EmailShell>
  );
}
