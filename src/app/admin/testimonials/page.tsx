"use client";

import { useState } from "react";
import useSWR from "swr";
import { toast } from "sonner";
import { postJSON } from "@/lib/fetchers";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { Plus, Trash2, Star, EyeOff, Eye } from "@/components/icons";

type Testimonial = {
  _id: string;
  patientName: string;
  quote: string;
  rating: number;
  isPublished: boolean;
  order: number;
};

const emptyForm = { patientName: "", quote: "", rating: 5 };

export default function AdminTestimonialsPage() {
  const { data: testimonials, mutate } = useSWR<Testimonial[]>("/api/testimonials?all=true");
  const [form, setForm] = useState(emptyForm);
  const [adding, setAdding] = useState(false);

  async function handleAdd() {
    if (!form.patientName.trim() || !form.quote.trim()) return;
    setAdding(true);
    try {
      await postJSON("/api/testimonials", { ...form, isPublished: true, order: testimonials?.length || 0 });
      toast.success("Testimonial added");
      setForm(emptyForm);
      mutate();
    } catch {
      toast.error("Couldn't add testimonial.");
    } finally {
      setAdding(false);
    }
  }

  async function togglePublish(t: Testimonial) {
    await postJSON(`/api/testimonials/${t._id}`, { isPublished: !t.isPublished }, "PATCH");
    mutate();
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this testimonial?")) return;
    await postJSON(`/api/testimonials/${id}`, {}, "DELETE");
    mutate();
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">Testimonials</h1>
      <p className="mt-1 text-sm text-muted">Manage patient testimonials shown across the site.</p>

      <Card className="mt-6">
        <h2 className="font-display text-base font-semibold text-ink">Add Testimonial</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Input
            placeholder="Patient name"
            value={form.patientName}
            onChange={(e) => setForm((f) => ({ ...f, patientName: e.target.value }))}
          />
          <Input
            type="number"
            min={1}
            max={5}
            value={form.rating}
            onChange={(e) => setForm((f) => ({ ...f, rating: Number(e.target.value) }))}
          />
        </div>
        <Textarea
          className="mt-4"
          rows={3}
          placeholder="Quote"
          value={form.quote}
          onChange={(e) => setForm((f) => ({ ...f, quote: e.target.value }))}
        />
        <Button variant="primary" className="mt-4" loading={adding} onClick={handleAdd}>
          <Plus className="size-4" />
          Add Testimonial
        </Button>
      </Card>

      <div className="mt-6 space-y-3">
        {testimonials?.map((t) => (
          <Card key={t._id} className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <p className="font-semibold text-ink">{t.patientName}</p>
                <Badge variant={t.isPublished ? "success" : "neutral"}>
                  {t.isPublished ? "Published" : "Hidden"}
                </Badge>
              </div>
              <div className="mt-1 flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={i < t.rating ? "size-3.5 fill-accent-500 text-accent-500" : "size-3.5 text-border"} />
                ))}
              </div>
              <p className="mt-2 text-sm text-ink-soft">{t.quote}</p>
            </div>
            <div className="flex shrink-0 gap-2">
              <Button variant="ghost" size="icon" onClick={() => togglePublish(t)}>
                {t.isPublished ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
              </Button>
              <Button variant="ghost" size="icon" onClick={() => handleDelete(t._id)}>
                <Trash2 className="size-3.5 text-danger" />
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
