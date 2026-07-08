import { Text } from "@react-email/components";
import * as React from "react";
import { EmailShell } from "@/emails/layout/EmailShell";

export default function QueryReceivedAdmin({
  query,
  siteName,
}: {
  query: { name: string; email: string; subject?: string; message: string };
  siteName?: string;
}) {
  return (
    <EmailShell
      previewText={`New query from ${query.name}`}
      heading="New Contact Query"
      siteName={siteName}
    >
      <Text style={{ fontSize: "14px", color: "#334155" }}>
        <strong>From:</strong> {query.name} ({query.email})
      </Text>
      {query.subject && (
        <Text style={{ fontSize: "14px", color: "#334155" }}>
          <strong>Subject:</strong> {query.subject}
        </Text>
      )}
      <Text style={{ fontSize: "14px", color: "#334155", whiteSpace: "pre-wrap" }}>
        {query.message}
      </Text>
    </EmailShell>
  );
}
