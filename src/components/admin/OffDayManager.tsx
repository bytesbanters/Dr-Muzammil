"use client";

import { useState } from "react";
import useSWR from "swr";
import { toast } from "sonner";
import { postJSON } from "@/lib/fetchers";
import { formatDate } from "@/lib/utils";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Plus, Trash2, CalendarX2 } from "@/components/icons";

type OffDay = { _id: string; date: string; reason?: string };

export function OffDayManager() {
  const { data: offDays, mutate } = useSWR<OffDay[]>("/api/availability/off-days");
  const [date, setDate] = useState("");
  const [reason, setReason] = useState("");
  const [adding, setAdding] = useState(false);

  async function handleAdd() {
    if (!date) return;
    setAdding(true);
    try {
      await postJSON("/api/availability/off-days", { date, reason: reason || undefined });
      toast.success("Off-day added");
      setDate("");
      setReason("");
      mutate();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Couldn't add off-day");
    } finally {
      setAdding(false);
    }
  }

  async function handleRemove(id: string) {
    try {
      await postJSON(`/api/availability/off-days/${id}`, {}, "DELETE");
      mutate();
    } catch {
      toast.error("Couldn't remove off-day");
    }
  }

  return (
    <Card>
      <h2 className="font-display text-lg font-semibold text-ink">Off Days</h2>
      <p className="mt-1 text-sm text-muted">
        Block specific dates (holidays, leave) regardless of the weekly schedule.
      </p>

      <div className="mt-4 flex flex-wrap items-end gap-3">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-ink-soft">Date</label>
          <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-auto" />
        </div>
        <div className="flex-1 min-w-40">
          <label className="mb-1.5 block text-sm font-medium text-ink-soft">Reason (optional)</label>
          <Input value={reason} onChange={(e) => setReason(e.target.value)} placeholder="e.g. Public holiday" />
        </div>
        <Button variant="primary" loading={adding} onClick={handleAdd} disabled={!date}>
          <Plus className="size-4" />
          Add
        </Button>
      </div>

      <div className="mt-5 space-y-2">
        {!offDays?.length && (
          <p className="flex items-center gap-2 text-sm text-muted">
            <CalendarX2 className="size-4" />
            No off-days scheduled.
          </p>
        )}
        {offDays?.map((d) => (
          <div
            key={d._id}
            className="flex items-center justify-between rounded-xl border border-border-soft px-4 py-2.5"
          >
            <div>
              <p className="text-sm font-medium text-ink">{formatDate(d.date)}</p>
              {d.reason && <p className="text-xs text-muted">{d.reason}</p>}
            </div>
            <Button variant="ghost" size="icon" onClick={() => handleRemove(d._id)}>
              <Trash2 className="size-3.5 text-danger" />
            </Button>
          </div>
        ))}
      </div>
    </Card>
  );
}
