"use client";

import useSWR from "swr";
import { toast } from "sonner";
import { postJSON } from "@/lib/fetchers";
import { formatDate, formatTime12h } from "@/lib/utils";
import { CLINIC_TIMEZONE_LABEL } from "@/lib/constants";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { CalendarClock, Video, MessageSquare, X, Inbox } from "@/components/icons";

type Appointment = {
  _id: string;
  date: string;
  startTime: string;
  reason: string;
  status: "pending" | "approved" | "rejected" | "completed" | "cancelled";
  jitsiLink?: string;
  adminNote?: string;
};

export function AppointmentList() {
  const { data: appointments, isLoading, mutate } = useSWR<Appointment[]>("/api/appointments", {
    refreshInterval: 5000,
  });

  async function handleCancel(id: string) {
    try {
      await postJSON(`/api/appointments/${id}`, {}, "DELETE");
      toast.success("Appointment cancelled.");
      mutate();
    } catch {
      toast.error("Couldn't cancel this appointment.");
    }
  }

  if (isLoading) {
    return <p className="text-sm text-muted">Loading your appointments...</p>;
  }

  if (!appointments || appointments.length === 0) {
    return (
      <Card className="flex flex-col items-center py-16 text-center">
        <Inbox className="size-10 text-muted-light" />
        <p className="mt-4 font-medium text-ink">No appointments yet</p>
        <p className="mt-1 text-sm text-muted">Book your first consultation to see it here.</p>
        <a href="/book-appointment">
          <Button variant="primary" className="mt-6">
            Book an Appointment
          </Button>
        </a>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {appointments.map((apt) => (
        <Card key={apt._id} className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-700">
              <CalendarClock className="size-5" />
            </span>
            <div>
              <p className="font-semibold text-ink">
                {formatDate(apt.date)} at {formatTime12h(apt.startTime)}
              </p>
              <p className="text-xs text-muted">{CLINIC_TIMEZONE_LABEL}</p>
              <p className="mt-1.5 flex items-start gap-1.5 text-sm text-ink-soft">
                <MessageSquare className="mt-0.5 size-3.5 shrink-0 text-muted" />
                {apt.reason}
              </p>
              {apt.adminNote && (
                <p className="mt-1 text-xs text-muted">Note: {apt.adminNote}</p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 sm:flex-col sm:items-end">
            <StatusBadge status={apt.status} />
            {apt.status === "approved" && apt.jitsiLink && (
              <a href={apt.jitsiLink} target="_blank" rel="noopener noreferrer">
                <Button variant="accent" size="sm">
                  <Video className="size-3.5" />
                  Join Call
                </Button>
              </a>
            )}
            {apt.status === "pending" && (
              <Button variant="ghost" size="sm" onClick={() => handleCancel(apt._id)}>
                <X className="size-3.5" />
                Cancel
              </Button>
            )}
          </div>
        </Card>
      ))}
    </div>
  );
}
