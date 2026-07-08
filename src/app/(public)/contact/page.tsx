import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import { ContactForm } from "@/components/sections/ContactForm";
import { Card } from "@/components/ui/Card";
import { MapPin, Phone, Mail, Clock } from "@/components/icons";

export const metadata: Metadata = { title: "Contact" };

export default async function ContactPage() {
  const contactInfo = await getContent<{
    address?: string;
    phone?: string;
    email?: string;
    hoursNote?: string;
  }>("contactInfo");

  return (
    <div className="container-app py-16 sm:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="font-display text-4xl font-bold text-ink">Get in Touch</h1>
        <p className="mt-4 text-lg text-muted">
          Have a question or need to discuss something before booking? Send a message and we&apos;ll
          respond as soon as possible.
        </p>
      </div>

      <div className="mt-14 grid gap-8 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <ContactForm />
        </Card>

        <div className="space-y-4 lg:col-span-2">
          <Card className="flex items-start gap-4">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-700">
              <MapPin className="size-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-ink">Location</p>
              <p className="mt-1 text-sm text-muted">{contactInfo.address}</p>
            </div>
          </Card>
          <Card className="flex items-start gap-4">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-700">
              <Phone className="size-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-ink">Phone</p>
              <p className="mt-1 text-sm text-muted">{contactInfo.phone}</p>
            </div>
          </Card>
          <Card className="flex items-start gap-4">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-700">
              <Mail className="size-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-ink">Email</p>
              <p className="mt-1 text-sm text-muted">{contactInfo.email}</p>
            </div>
          </Card>
          <Card className="flex items-start gap-4">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-700">
              <Clock className="size-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-ink">Availability</p>
              <p className="mt-1 text-sm text-muted">{contactInfo.hoursNote}</p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
