import type { Metadata } from "next";
import { BookingFlow } from "@/components/booking/BookingFlow";
import { Video, ShieldCheck, Clock } from "@/components/icons";

export const metadata: Metadata = { title: "Book an Appointment" };

export default function BookAppointmentPage() {
  return (
    <div className="container-app py-16 sm:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="font-display text-4xl font-bold text-ink">Book an Appointment</h1>
        <p className="mt-4 text-lg text-muted">
          Choose an available time below. Your request will be reviewed and confirmed by email.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted">
          <span className="flex items-center gap-1.5">
            <Video className="size-4 text-primary-600" />
            Online video or in-person
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="size-4 text-primary-600" />
            Usually confirmed within a day
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="size-4 text-primary-600" />
            Secure &amp; private
          </span>
        </div>
      </div>

      <div className="mt-14">
        <BookingFlow />
      </div>
    </div>
  );
}
