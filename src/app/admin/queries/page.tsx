"use client";

import { useState } from "react";
import useSWR from "swr";
import { toast } from "sonner";
import { postJSON } from "@/lib/fetchers";
import { formatDate } from "@/lib/utils";
import { FilterTabs } from "@/components/admin/FilterTabs";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Inbox, Mail, Phone, CheckCircle2, Trash2 } from "@/components/icons";

type Query = {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
  status: "new" | "read" | "resolved";
  createdAt: string;
};

const STATUS_OPTIONS = [
  { value: "new", label: "New" },
  { value: "read", label: "Read" },
  { value: "resolved", label: "Resolved" },
  { value: "", label: "All" },
] as const;

export default function AdminQueriesPage() {
  const [status, setStatus] = useState<(typeof STATUS_OPTIONS)[number]["value"]>("new");
  const { data: queries, mutate } = useSWR<Query[]>(
    `/api/queries${status ? `?status=${status}` : ""}`,
    { refreshInterval: 5000 }
  );

  async function updateStatus(id: string, newStatus: "read" | "resolved") {
    try {
      await postJSON(`/api/queries/${id}`, { status: newStatus }, "PATCH");
      mutate();
    } catch {
      toast.error("Couldn't update this query.");
    }
  }

  async function handleDelete(id: string) {
    try {
      await postJSON(`/api/queries/${id}`, {}, "DELETE");
      toast.success("Query deleted");
      mutate();
    } catch {
      toast.error("Couldn't delete this query.");
    }
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">Contact Queries</h1>
      <p className="mt-1 text-sm text-muted">Messages submitted through the Contact page.</p>

      <div className="mt-6">
        <FilterTabs options={STATUS_OPTIONS} value={status} onChange={setStatus} />
      </div>

      <div className="mt-6 space-y-4">
        {!queries?.length && (
          <Card className="flex flex-col items-center py-16 text-center">
            <Inbox className="size-10 text-muted-light" />
            <p className="mt-4 text-sm text-muted">No queries in this view.</p>
          </Card>
        )}

        {queries?.map((q) => (
          <Card key={q._id}>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="font-semibold text-ink">{q.name}</p>
                {q.subject && <p className="text-sm text-ink-soft">{q.subject}</p>}
                <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
                  <span className="flex items-center gap-1">
                    <Mail className="size-3" />
                    {q.email}
                  </span>
                  {q.phone && (
                    <span className="flex items-center gap-1">
                      <Phone className="size-3" />
                      {q.phone}
                    </span>
                  )}
                  <span>{formatDate(q.createdAt)}</span>
                </p>
              </div>
              <StatusBadge status={q.status} />
            </div>

            <p className="mt-3 text-sm leading-relaxed text-ink-soft">{q.message}</p>

            <div className="mt-4 flex gap-2">
              {q.status !== "resolved" && (
                <Button variant="primary" size="sm" onClick={() => updateStatus(q._id, "resolved")}>
                  <CheckCircle2 className="size-3.5" />
                  Mark Resolved
                </Button>
              )}
              {q.status === "new" && (
                <Button variant="outline" size="sm" onClick={() => updateStatus(q._id, "read")}>
                  Mark Read
                </Button>
              )}
              <Button variant="ghost" size="sm" onClick={() => handleDelete(q._id)}>
                <Trash2 className="size-3.5" />
                Delete
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
