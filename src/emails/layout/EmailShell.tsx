import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Section,
  Text,
  Hr,
} from "@react-email/components";
import * as React from "react";
import { SITE_NAME } from "@/lib/constants";

export function EmailShell({
  previewText,
  heading,
  children,
  siteName = SITE_NAME,
}: {
  previewText: string;
  heading: string;
  children: React.ReactNode;
  siteName?: string;
}) {
  return (
    <Html>
      <Head />
      <Preview>{previewText}</Preview>
      <Body style={{ backgroundColor: "#f8fafc", fontFamily: "Helvetica, Arial, sans-serif" }}>
        <Container
          style={{
            backgroundColor: "#ffffff",
            margin: "40px auto",
            padding: "32px",
            borderRadius: "16px",
            maxWidth: "480px",
            border: "1px solid #e2e8f0",
          }}
        >
          <Text style={{ fontSize: "14px", fontWeight: 700, color: "#0f766e", margin: 0 }}>
            {siteName}
          </Text>
          <Heading style={{ fontSize: "20px", color: "#0f172a", marginTop: "12px" }}>
            {heading}
          </Heading>
          <Section>{children}</Section>
          <Hr style={{ borderColor: "#e2e8f0", margin: "24px 0" }} />
          <Text style={{ fontSize: "12px", color: "#94a3b8" }}>
            This is an automated message from {siteName}&apos;s appointment system.
          </Text>
        </Container>
      </Body>
    </Html>
  );
}
