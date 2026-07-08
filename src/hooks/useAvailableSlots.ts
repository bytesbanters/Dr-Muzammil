import useSWR from "swr";
import type { Slot } from "@/lib/slots";

type SlotsResponse = {
  timezone: string;
  slotDurationMinutes: number;
  slots: Record<string, Slot[]>;
};

export function useAvailableSlots(start: string, end: string) {
  const { data, error, isLoading, mutate } = useSWR<SlotsResponse>(
    `/api/availability/slots?start=${start}&end=${end}`
  );

  return {
    slotsByDate: data?.slots ?? {},
    timezone: data?.timezone,
    isLoading,
    error,
    mutate,
  };
}
