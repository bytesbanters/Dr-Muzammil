"use client";

import { cn } from "@/lib/utils";
import type { Slot } from "@/lib/slots";

function addDays(base: Date, days: number) {
  const d = new Date(base);
  d.setDate(d.getDate() + days);
  return d;
}

function toDateStr(d: Date) {
  return d.toISOString().slice(0, 10);
}

export function DateStrip({
  days,
  slotsByDate,
  selectedDate,
  onSelect,
  isLoading,
}: {
  days: number;
  slotsByDate: Record<string, Slot[]>;
  selectedDate: string | null;
  onSelect: (date: string) => void;
  isLoading: boolean;
}) {
  const today = new Date();
  const dates = Array.from({ length: days }, (_, i) => addDays(today, i));

  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
      {dates.map((d) => {
        const dateStr = toDateStr(d);
        const daySlots = slotsByDate[dateStr] ?? [];
        const openCount = daySlots.filter((s) => !s.isBooked).length;
        const isClosed = daySlots.length === 0;
        const isFull = !isClosed && openCount === 0;
        const isSelected = dateStr === selectedDate;

        return (
          <button
            key={dateStr}
            type="button"
            disabled={isClosed || isFull || isLoading}
            onClick={() => onSelect(dateStr)}
            className={cn(
              "flex min-w-[4.25rem] shrink-0 flex-col items-center rounded-2xl border px-3 py-3 text-center transition-colors",
              isSelected
                ? "border-primary-700 bg-primary-700 text-white"
                : isClosed || isFull
                  ? "cursor-not-allowed border-border-soft bg-surface-alt text-muted-light"
                  : "border-border bg-surface text-ink hover:border-primary-300 hover:bg-primary-50"
            )}
          >
            <span className="text-[11px] font-medium uppercase opacity-80">
              {d.toLocaleDateString("en-US", { weekday: "short" })}
            </span>
            <span className="mt-1 text-lg font-bold">{d.getDate()}</span>
            <span className="mt-1 text-[10px]">
              {isClosed ? "Closed" : isFull ? "Full" : `${openCount} open`}
            </span>
          </button>
        );
      })}
    </div>
  );
}
