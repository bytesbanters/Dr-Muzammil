import { Resend } from "resend";
import type { ReactElement } from "react";

const RESEND_API_KEY = process.env.RESEND_API_KEY;
const RESEND_FROM_EMAIL = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";

let resendClient: Resend | null = null;

export function isResendConfigured() {
  return Boolean(RESEND_API_KEY);
}

function getClient() {
  if (!RESEND_API_KEY) return null;
  if (!resendClient) resendClient = new Resend(RESEND_API_KEY);
  return resendClient;
}

/** Sends an email via Resend. Never throws — logs and returns false on
 * failure so callers can treat email as a best-effort side effect. */
export async function sendEmail({
  to,
  subject,
  react,
  fromName = "Dr. Muzammil Sarab",
}: {
  to: string | string[];
  subject: string;
  react: ReactElement;
  fromName?: string;
}): Promise<boolean> {
  const client = getClient();
  if (!client) return false;

  try {
    const { error } = await client.emails.send({
      from: `${fromName} <${RESEND_FROM_EMAIL}>`,
      to,
      subject,
      react,
    });
    if (error) {
      console.error("Resend send error:", error);
      return false;
    }
    return true;
  } catch (err) {
    console.error("Resend send exception:", err);
    return false;
  }
}
