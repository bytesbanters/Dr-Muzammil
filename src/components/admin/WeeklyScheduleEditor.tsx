"use client";

import { useState } from "react";
import useSWR from "swr";
import { toast } from "sonner";
import { postJSON } from "@/lib/fetchers";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Plus, Trash2, Save } from "@/components/icons";

const DAY_LABELS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

type TimeRange = { start: string; end: string };
type DaySchedule = { day: number; isOpen: boolean; ranges: TimeRange[] };
type Availability = {
  timezone: string;
  weeklySchedule: DaySchedule[];
  slotDurationMinutes: number;
  bufferMinutes: number;
};

export function WeeklyScheduleEditor() {
  const { data, mutate } = useSWR<Availability>("/api/availability");
  const [schedule, setSchedule] = useState<DaySchedule[] | null>(null);
  const [slotDuration, setSlotDuration] = useState(30);
  const [buffer, setBuffer] = useState(0);
  const [timezone, setTimezone] = useState("Asia/Karachi");
  const [saving, setSaving] = useState(false);

  // Adjust state during render (React-recommended pattern) instead of an
  // effect: seed the editable draft once, the first time data arrives.
  if (data && !schedule) {
    setSchedule(data.weeklySchedule);
    setSlotDuration(data.slotDurationMinutes);
    setBuffer(data.bufferMinutes);
    setTimezone(data.timezone);
  }

  if (!schedule) {
    return <Card>Loading availability...</Card>;
  }

  function updateDay(day: number, updates: Partial<DaySchedule>) {
    setSchedule((prev) => prev!.map((d) => (d.day === day ? { ...d, ...updates } : d)));
  }

  function addRange(day: number) {
    updateDay(day, {
      ranges: [...schedule!.find((d) => d.day === day)!.ranges, { start: "09:00", end: "17:00" }],
    });
  }

  function updateRange(day: number, index: number, field: "start" | "end", value: string) {
    const daySchedule = schedule!.find((d) => d.day === day)!;
    const ranges = daySchedule.ranges.map((r, i) => (i === index ? { ...r, [field]: value } : r));
    updateDay(day, { ranges });
  }

  function removeRange(day: number, index: number) {
    const daySchedule = schedule!.find((d) => d.day === day)!;
    updateDay(day, { ranges: daySchedule.ranges.filter((_, i) => i !== index) });
  }

  async function handleSave() {
    setSaving(true);
    try {
      await postJSON(
        "/api/availability",
        { timezone, weeklySchedule: schedule, slotDurationMinutes: slotDuration, bufferMinutes: buffer },
        "PUT"
      );
      toast.success("Availability updated");
      mutate();
    } catch {
      toast.error("Couldn't save availability.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Card>
      <div className="grid gap-4 border-b border-border-soft pb-5 sm:grid-cols-3">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-ink-soft">Timezone</label>
          <Input value={timezone} onChange={(e) => setTimezone(e.target.value)} />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-ink-soft">Slot Length (min)</label>
          <Input
            type="number"
            value={slotDuration}
            onChange={(e) => setSlotDuration(Number(e.target.value))}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-ink-soft">Buffer Between (min)</label>
          <Input type="number" value={buffer} onChange={(e) => setBuffer(Number(e.target.value))} />
        </div>
      </div>

      <div className="mt-5 space-y-5">
        {schedule.map((daySchedule) => (
          <div key={daySchedule.day} className="border-b border-border-soft pb-5 last:border-0 last:pb-0">
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2.5">
                <input
                  type="checkbox"
                  checked={daySchedule.isOpen}
                  onChange={(e) => updateDay(daySchedule.day, { isOpen: e.target.checked })}
                  className="size-4 rounded border-border accent-primary-700"
                />
                <span className="font-medium text-ink">{DAY_LABELS[daySchedule.day]}</span>
              </label>
              {daySchedule.isOpen && (
                <Button variant="ghost" size="sm" onClick={() => addRange(daySchedule.day)}>
                  <Plus className="size-3.5" />
                  Add Range
                </Button>
              )}
            </div>

            {daySchedule.isOpen && (
              <div className="mt-3 space-y-2 pl-6">
                {daySchedule.ranges.length === 0 && (
                  <p className="text-xs text-muted">No time ranges yet — add one above.</p>
                )}
                {daySchedule.ranges.map((range, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <Input
                      type="time"
                      value={range.start}
                      onChange={(e) => updateRange(daySchedule.day, i, "start", e.target.value)}
                      className="w-auto"
                    />
                    <span className="text-sm text-muted">to</span>
                    <Input
                      type="time"
                      value={range.end}
                      onChange={(e) => updateRange(daySchedule.day, i, "end", e.target.value)}
                      className="w-auto"
                    />
                    <Button variant="ghost" size="icon" onClick={() => removeRange(daySchedule.day, i)}>
                      <Trash2 className="size-3.5 text-danger" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <Button variant="primary" className="mt-6" loading={saving} onClick={handleSave}>
        <Save className="size-4" />
        Save Availability
      </Button>
    </Card>
  );
}
