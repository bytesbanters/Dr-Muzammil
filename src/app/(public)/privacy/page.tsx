import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/content";

export const metadata: Metadata = { title: "Privacy Policy" };

export default async function PrivacyPage() {
  const { siteName } = await getSiteSettings();

  return (
    <div className="container-app max-w-3xl py-16 sm:py-24">
      <h1 className="font-display text-4xl font-bold text-ink">Privacy Policy</h1>
      <div className="prose prose-slate mt-8 max-w-none prose-headings:font-display prose-headings:text-ink prose-p:text-ink-soft prose-p:leading-relaxed prose-li:text-ink-soft">
        <p>
          This Privacy Policy explains how {siteName}&apos;s website (&ldquo;the Site&rdquo;)
          collects, uses, and protects information you provide when booking appointments, sending
          contact queries, or signing in with Google.
        </p>

        <h2>Information We Collect</h2>
        <ul>
          <li>Basic profile information from Google Sign-In (name, email, profile photo).</li>
          <li>Appointment details you submit (date/time preference, reason for visit, phone number).</li>
          <li>Contact form submissions (name, email, phone, message).</li>
        </ul>

        <h2>How We Use Your Information</h2>
        <p>
          Information is used solely to manage appointment scheduling, respond to inquiries, and
          send related email notifications (confirmations, approvals, and video consultation
          links). We do not sell or share your information with third parties for marketing
          purposes.
        </p>

        <h2>Video Consultations</h2>
        <p>
          Online consultations use Jitsi Meet, accessed via a private, unguessable link generated
          for each approved appointment and sent only by email. This Site is not a HIPAA-certified
          platform — please avoid sharing highly sensitive medical records through the booking or
          contact forms; use them for scheduling and general inquiries only.
        </p>

        <h2>Data Storage</h2>
        <p>
          Data is stored securely using MongoDB Atlas with encryption at rest and in transit.
          Access is restricted to the doctor and authorized administrators.
        </p>

        <h2>Your Rights</h2>
        <p>
          You may request access to, correction of, or deletion of your personal data by
          contacting us via the Contact page.
        </p>

        <h2>Contact</h2>
        <p>If you have questions about this policy, please reach out via the Contact page.</p>
      </div>
    </div>
  );
}
