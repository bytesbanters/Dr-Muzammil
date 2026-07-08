"use client";

import { useState } from "react";
import useSWR from "swr";
import { toast } from "sonner";
import { postJSON } from "@/lib/fetchers";
import { formatDate } from "@/lib/utils";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { Plus, Trash2, ShieldCheck } from "@/components/icons";
import { BOOTSTRAP_ADMIN_EMAIL } from "@/lib/constants";

type Admin = { _id: string; email: string; addedBy: string; createdAt: string };

export default function AdminAdminsPage() {
  const { data: admins, mutate } = useSWR<Admin[]>("/api/admins");
  const [email, setEmail] = useState("");
  const [adding, setAdding] = useState(false);

  async function handleAdd() {
    if (!email.trim()) return;
    setAdding(true);
    try {
      await postJSON("/api/admins", { email });
      toast.success("Admin added");
      setEmail("");
      mutate();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Couldn't add admin.");
    } finally {
      setAdding(false);
    }
  }

  async function handleRemove(adminEmail: string) {
    if (!confirm(`Remove admin access for ${adminEmail}?`)) return;
    try {
      await postJSON(`/api/admins/${encodeURIComponent(adminEmail)}`, {}, "DELETE");
      toast.success("Admin removed");
      mutate();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Couldn't remove admin.");
    }
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">Admins</h1>
      <p className="mt-1 text-sm text-muted">
        Anyone on this list gets full admin access automatically when they sign in with Google.
      </p>

      <Card className="mt-6">
        <div className="flex flex-wrap items-end gap-3">
          <div className="flex-1 min-w-52">
            <label className="mb-1.5 block text-sm font-medium text-ink-soft">Email Address</label>
            <Input
              type="email"
              placeholder="newadmin@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <Button variant="primary" loading={adding} onClick={handleAdd}>
            <Plus className="size-4" />
            Add Admin
          </Button>
        </div>

        <div className="mt-6 space-y-2">
          {admins?.map((admin) => (
            <div
              key={admin._id}
              className="flex items-center justify-between rounded-xl border border-border-soft px-4 py-3"
            >
              <div className="flex items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-full bg-primary-50 text-primary-700">
                  <ShieldCheck className="size-4" />
                </span>
                <div>
                  <p className="flex items-center gap-2 text-sm font-medium text-ink">
                    {admin.email}
                    {admin.email === BOOTSTRAP_ADMIN_EMAIL && <Badge variant="primary">Super Admin</Badge>}
                  </p>
                  <p className="text-xs text-muted">
                    Added by {admin.addedBy} &middot; {formatDate(admin.createdAt)}
                  </p>
                </div>
              </div>
              {admin.email !== BOOTSTRAP_ADMIN_EMAIL && (
                <Button variant="ghost" size="icon" onClick={() => handleRemove(admin.email)}>
                  <Trash2 className="size-3.5 text-danger" />
                </Button>
              )}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
