"use client";

import { useState } from "react";
import useSWR from "swr";
import { toast } from "sonner";
import { postJSON } from "@/lib/fetchers";
import { formatDate, formatTime12h } from "@/lib/utils";
import { FilterTabs } from "@/components/admin/FilterTabs";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Dialog } from "@/components/ui/Dialog";
import { Textarea } from "@/components/ui/Input";
import { Inbox, Check, X, Phone, Mail, MessageSquare } from "@/components/icons";

type Appointment = {
  _id: string;
  patientName: string;
  patientEmail: string;
  patientPhone?: string;
  date: string;
  startTime: string;
  reason: string;
  status: "pending" | "approved" | "rejected" | "completed" | "cancelled";
  adminNote?: string;
};

const STATUS_OPTIONS = [
  { value: "pending", label: "Pending" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
  { value: "cancelled", label: "Cancelled" },
  { value: "", label: "All" },
] as const;

export default function AdminAppointmentsPage() {
  const [status, setStatus] = useState<(typeof STATUS_OPTIONS)[number]["value"]>("pending");
  const [dialogState, setDialogState] = useState<{ id: string; action: "approve" | "reject" } | null>(
    null
  );
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const { data: appointments, mutate } = useSWR<Appointment[]>(
    `/api/appointments${status ? `?status=${status}` : ""}`,
    { refreshInterval: 5000 }
  );

  async function handleAction() {
    if (!dialogState) return;
    setSubmitting(true);
    try {
      await postJSON(`/api/appointments/${dialogState.id}/${dialogState.action}`, { adminNote: note });
      toast.success(dialogState.action === "approve" ? "Appointment approved" : "Appointment rejected");
      setDialogState(null);
      setNote("");
      mutate();
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">Appointments</h1>
      <p className="mt-1 text-sm text-muted">Review, approve, or decline appointment requests.</p>

      <div className="mt-6">
        <FilterTabs options={STATUS_OPTIONS} value={status} onChange={setStatus} />
      </div>

      <div className="mt-6 space-y-4">
        {!appointments?.length && (
          <Card className="flex flex-col items-center py-16 text-center">
            <Inbox className="size-10 text-muted-light" />
            <p className="mt-4 text-sm text-muted">No appointments in this view.</p>
          </Card>
        )}

        {appointments?.map((apt) => (
          <Card key={apt._id}>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="font-semibold text-ink">
                  {formatDate(apt.date)} at {formatTime12h(apt.startTime)}
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-ink-soft">
                  {apt.patientName}
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted">
                  <Mail className="size-3" />
                  {apt.patientEmail}
                  {apt.patientPhone && (
                    <>
                      <Phone className="ml-2 size-3" />
                      {apt.patientPhone}
                    </>
                  )}
                </p>
              </div>
              <StatusBadge status={apt.status} />
            </div>

            <p className="mt-3 flex items-start gap-1.5 text-sm text-ink-soft">
              <MessageSquare className="mt-0.5 size-3.5 shrink-0 text-muted" />
              {apt.reason}
            </p>
            {apt.adminNote && <p className="mt-1 text-xs text-muted">Note: {apt.adminNote}</p>}

            {apt.status === "pending" && (
              <div className="mt-4 flex gap-2">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => setDialogState({ id: apt._id, action: "approve" })}
                >
                  <Check className="size-3.5" />
                  Approve
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => setDialogState({ id: apt._id, action: "reject" })}
                >
                  <X className="size-3.5" />
                  Decline
                </Button>
              </div>
            )}
          </Card>
        ))}
      </div>

      <Dialog
        open={!!dialogState}
        onOpenChange={(open) => !open && setDialogState(null)}
        title={dialogState?.action === "approve" ? "Approve Appointment" : "Decline Appointment"}
        description={
          dialogState?.action === "approve"
            ? "A video consultation link will be generated and emailed to the patient."
            : "The patient will be notified by email."
        }
      >
        <Textarea
          rows={3}
          placeholder="Optional note to include in the email..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
        <div className="mt-4 flex justify-end gap-2">
          <Button variant="ghost" onClick={() => setDialogState(null)}>
            Cancel
          </Button>
          <Button
            variant={dialogState?.action === "approve" ? "primary" : "danger"}
            loading={submitting}
            onClick={handleAction}
          >
            {dialogState?.action === "approve" ? "Approve & Send" : "Decline & Notify"}
          </Button>
        </div>
      </Dialog>
    </div>
  );
}
