import { Text } from "@react-email/components";
import * as React from "react";
import { EmailShell } from "@/emails/layout/EmailShell";
import { SITE_NAME } from "@/lib/constants";

export default function QueryReceivedPatient({
  query,
  siteName = SITE_NAME,
}: {
  query: { name: string; message: string };
  siteName?: string;
}) {
  return (
    <EmailShell
      previewText="We received your message"
      heading="We've Received Your Message"
      siteName={siteName}
    >
      <Text style={{ fontSize: "14px", color: "#334155" }}>Hi {query.name},</Text>
      <Text style={{ fontSize: "14px", color: "#334155" }}>
        Thank you for reaching out to {siteName}. We&apos;ve received your message and will get
        back to you as soon as possible.
      </Text>
      <Text
        style={{
          fontSize: "13px",
          color: "#64748b",
          backgroundColor: "#f8fafc",
          padding: "12px 16px",
          borderRadius: "8px",
          whiteSpace: "pre-wrap",
        }}
      >
        {query.message}
      </Text>
    </EmailShell>
  );
}
