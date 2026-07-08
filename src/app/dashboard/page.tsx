import type { Metadata } from "next";
import { AppointmentList } from "@/components/dashboard/AppointmentList";

export const metadata: Metadata = { title: "My Appointments" };

export default function DashboardPage() {
  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">My Appointments</h1>
      <p className="mt-1 text-sm text-muted">Track and manage your appointment requests.</p>
      <div className="mt-8">
        <AppointmentList />
      </div>
    </div>
  );
}
