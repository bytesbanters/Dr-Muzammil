"use client";

import { useMemo, useState } from "react";
import { useSession, signIn } from "next-auth/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { useAvailableSlots } from "@/hooks/useAvailableSlots";
import { postJSON, FetchError } from "@/lib/fetchers";
import { createAppointmentSchema, type CreateAppointmentInput } from "@/lib/validations/appointment";
import { BOOKING_WINDOW_DAYS, CLINIC_TIMEZONE_LABEL } from "@/lib/constants";
import { formatDate, formatTime12h } from "@/lib/utils";
import type { Slot } from "@/lib/slots";
import { DateStrip } from "@/components/booking/DateStrip";
import { TimeSlotGrid } from "@/components/booking/TimeSlotGrid";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FormField, Input, Textarea } from "@/components/ui/Input";
import {
  CalendarClock,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  LogIn,
} from "@/components/icons";

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}
function addDays(dateStr: string, days: number) {
  const d = new Date(`${dateStr}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export function BookingFlow() {
  const { data: session, status: sessionStatus } = useSession();
  const [step, setStep] = useState<"select" | "details" | "success">("select");
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<Slot | null>(null);

  const start = todayStr();
  const end = useMemo(() => addDays(start, BOOKING_WINDOW_DAYS), [start]);
  const { slotsByDate, isLoading, mutate } = useAvailableSlots(start, end);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CreateAppointmentInput>({
    resolver: zodResolver(createAppointmentSchema),
    values: selectedDate && selectedSlot
      ? {
          date: selectedDate,
          startTime: selectedSlot.startTime,
          endTime: selectedSlot.endTime,
          patientName: session?.user?.name || "",
          patientPhone: "",
          reason: "",
        }
      : undefined,
  });

  function handleSelectDate(date: string) {
    setSelectedDate(date);
    setSelectedSlot(null);
  }

  async function onSubmit(values: CreateAppointmentInput) {
    try {
      await postJSON("/api/appointments", values);
      setStep("success");
    } catch (err) {
      if (err instanceof FetchError && err.status === 409) {
        toast.error(err.message);
        setSelectedSlot(null);
        setStep("select");
        mutate();
      } else {
        toast.error("Couldn't submit your request. Please try again.");
      }
    }
  }

  if (sessionStatus === "loading") return null;

  if (sessionStatus !== "authenticated") {
    return (
      <Card className="mx-auto max-w-md text-center">
        <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-primary-50 text-primary-700">
          <ShieldCheck className="size-7" />
        </span>
        <h2 className="mt-4 font-display text-xl font-semibold text-ink">Sign In to Book</h2>
        <p className="mt-2 text-sm text-muted">
          Please sign in with Google to request an appointment and track its status.
        </p>
        <Button
          variant="primary"
          size="lg"
          className="mt-6 w-full"
          onClick={() => signIn("google", { callbackUrl: "/book-appointment" })}
        >
          <LogIn className="size-4" />
          Sign in with Google
        </Button>
      </Card>
    );
  }

  if (step === "success") {
    return (
      <Card className="mx-auto max-w-md text-center">
        <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-success-bg text-success">
          <CheckCircle2 className="size-7" />
        </span>
        <h2 className="mt-4 font-display text-xl font-semibold text-ink">Request Sent!</h2>
        <p className="mt-2 text-sm text-muted">
          Your appointment request for{" "}
          <strong>
            {selectedDate && formatDate(selectedDate)} at{" "}
            {selectedSlot && formatTime12h(selectedSlot.startTime)}
          </strong>{" "}
          has been sent. You&apos;ll receive an email once it&apos;s confirmed.
        </p>
        <a href="/dashboard">
          <Button variant="outline" size="lg" className="mt-6 w-full">
            View My Appointments
          </Button>
        </a>
      </Card>
    );
  }

  if (step === "details" && selectedDate && selectedSlot) {
    return (
      <Card className="mx-auto max-w-lg">
        <button
          type="button"
          onClick={() => setStep("select")}
          className="flex items-center gap-1.5 text-sm font-medium text-primary-700 hover:underline"
        >
          <ArrowLeft className="size-4" />
          Change Time
        </button>

        <div className="mt-4 flex items-center gap-3 rounded-xl bg-primary-50 p-4">
          <CalendarClock className="size-5 text-primary-700" />
          <div className="text-sm text-primary-900">
            <strong>{formatDate(selectedDate)}</strong> at{" "}
            <strong>{formatTime12h(selectedSlot.startTime)}</strong> ({CLINIC_TIMEZONE_LABEL})
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5">
          <FormField label="Full Name" htmlFor="patientName" error={errors.patientName?.message}>
            <Input id="patientName" {...register("patientName")} />
          </FormField>
          <FormField label="Phone (optional)" htmlFor="patientPhone" error={errors.patientPhone?.message}>
            <Input id="patientPhone" type="tel" placeholder="+92 300 1234567" {...register("patientPhone")} />
          </FormField>
          <FormField label="Reason for Visit" htmlFor="reason" error={errors.reason?.message}>
            <Textarea
              id="reason"
              rows={4}
              placeholder="Briefly describe your symptoms or concern..."
              {...register("reason")}
            />
          </FormField>
          <Button type="submit" variant="accent" size="lg" loading={isSubmitting} className="w-full">
            Request Appointment
            <ArrowRight className="size-4" />
          </Button>
        </form>
      </Card>
    );
  }

  return (
    <Card className="mx-auto max-w-2xl">
      <h2 className="font-display text-lg font-semibold text-ink">1. Choose a Date</h2>
      <div className="mt-4">
        <DateStrip
          days={BOOKING_WINDOW_DAYS}
          slotsByDate={slotsByDate}
          selectedDate={selectedDate}
          onSelect={handleSelectDate}
          isLoading={isLoading}
        />
      </div>

      {selectedDate && (
        <>
          <h2 className="mt-8 font-display text-lg font-semibold text-ink">2. Choose a Time</h2>
          <p className="text-xs text-muted">All times shown in {CLINIC_TIMEZONE_LABEL}</p>
          <div className="mt-4">
            <TimeSlotGrid
              slots={slotsByDate[selectedDate] ?? []}
              selected={selectedSlot}
              onSelect={setSelectedSlot}
            />
          </div>
        </>
      )}

      <Button
        variant="accent"
        size="lg"
        className="mt-8 w-full"
        disabled={!selectedDate || !selectedSlot}
        onClick={() => setStep("details")}
      >
        Continue
        <ArrowRight className="size-4" />
      </Button>
    </Card>
  );
}
