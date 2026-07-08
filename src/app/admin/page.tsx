"use client";

import useSWR from "swr";
import Link from "next/link";
import { StatCard } from "@/components/admin/StatCard";
import { Button } from "@/components/ui/Button";
import { Clock, CalendarClock, Inbox, FileText, ArrowRight } from "@/components/icons";

type Stats = {
  pendingAppointments: number;
  totalAppointmentsThisMonth: number;
  newQueries: number;
  publishedPosts: number;
};

export default function AdminOverviewPage() {
  const { data } = useSWR<Stats>("/api/stats", { refreshInterval: 15000 });

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">Overview</h1>
      <p className="mt-1 text-sm text-muted">A quick look at what needs your attention.</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Clock} label="Pending Appointments" value={data?.pendingAppointments ?? "—"} accent="warning" />
        <StatCard icon={CalendarClock} label="Appointments This Month" value={data?.totalAppointmentsThisMonth ?? "—"} accent="primary" />
        <StatCard icon={Inbox} label="New Queries" value={data?.newQueries ?? "—"} accent="accent" />
        <StatCard icon={FileText} label="Published Posts" value={data?.publishedPosts ?? "—"} accent="success" />
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <Link href="/admin/appointments">
          <Button variant="outline" className="w-full justify-between">
            Review Appointment Requests
            <ArrowRight className="size-4" />
          </Button>
        </Link>
        <Link href="/admin/queries">
          <Button variant="outline" className="w-full justify-between">
            Review Contact Queries
            <ArrowRight className="size-4" />
          </Button>
        </Link>
        <Link href="/admin/availability">
          <Button variant="outline" className="w-full justify-between">
            Update Weekly Availability
            <ArrowRight className="size-4" />
          </Button>
        </Link>
        <Link href="/admin/content">
          <Button variant="outline" className="w-full justify-between">
            Edit Site Content
            <ArrowRight className="size-4" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
