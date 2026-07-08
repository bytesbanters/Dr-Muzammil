import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/content";

export const metadata: Metadata = { title: "Terms of Service" };

export default async function TermsPage() {
  const { siteName } = await getSiteSettings();

  return (
    <div className="container-app max-w-3xl py-16 sm:py-24">
      <h1 className="font-display text-4xl font-bold text-ink">Terms of Service</h1>
      <div className="prose prose-slate mt-8 max-w-none prose-headings:font-display prose-headings:text-ink prose-p:text-ink-soft prose-p:leading-relaxed prose-li:text-ink-soft">
        <p>
          By using {siteName}&apos;s website to request appointments or send inquiries, you agree
          to the following terms.
        </p>

        <h2>Not for Medical Emergencies</h2>
        <p>
          This Site is intended for scheduling non-emergency consultations. If you are
          experiencing a medical emergency, please call your local emergency services immediately
          or visit the nearest emergency room.
        </p>

        <h2>Appointment Requests</h2>
        <p>
          Submitting an appointment request does not guarantee a confirmed appointment. All
          requests are subject to review and approval. You will receive an email once your
          request has been approved or declined.
        </p>

        <h2>Video Consultations</h2>
        <p>
          Online consultations are provided via a third-party video platform (Jitsi Meet). By
          joining a video consultation, you acknowledge that you are responsible for ensuring a
          stable internet connection and a private environment for your appointment.
        </p>

        <h2>Account Information</h2>
        <p>
          You are responsible for the accuracy of the information you provide, including contact
          details and reason for visit.
        </p>

        <h2>Changes to These Terms</h2>
        <p>
          These terms may be updated from time to time. Continued use of the Site constitutes
          acceptance of any changes.
        </p>
      </div>
    </div>
  );
}
