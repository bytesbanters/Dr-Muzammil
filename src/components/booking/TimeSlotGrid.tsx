"use client";

import { cn, formatTime12h } from "@/lib/utils";
import type { Slot } from "@/lib/slots";

export function TimeSlotGrid({
  slots,
  selected,
  onSelect,
}: {
  slots: Slot[];
  selected: Slot | null;
  onSelect: (slot: Slot) => void;
}) {
  if (!slots.length) {
    return <p className="py-6 text-center text-sm text-muted">No slots available on this date.</p>;
  }

  return (
    <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
      {slots.map((slot) => {
        const isSelected = selected?.startTime === slot.startTime;
        return (
          <button
            key={slot.startTime}
            type="button"
            disabled={slot.isBooked}
            onClick={() => onSelect(slot)}
            className={cn(
              "rounded-xl border px-3 py-2.5 text-sm font-medium transition-colors",
              slot.isBooked
                ? "cursor-not-allowed border-border-soft bg-surface-alt text-muted-light line-through"
                : isSelected
                  ? "border-primary-700 bg-primary-700 text-white"
                  : "border-border bg-surface text-ink hover:border-primary-300 hover:bg-primary-50"
            )}
          >
            {formatTime12h(slot.startTime)}
          </button>
        );
      })}
    </div>
  );
}
