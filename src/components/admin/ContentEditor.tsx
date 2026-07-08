"use client";

import { useState } from "react";
import useSWR from "swr";
import { toast } from "sonner";
import { postJSON } from "@/lib/fetchers";
import { CMS_SCHEMA_MAP, type FieldDef } from "@/lib/cms-schema-map";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";
import { ImageUpload } from "@/components/ui/ImageUpload";
import { ArrayFieldEditor } from "@/components/admin/ArrayFieldEditor";
import { Save } from "@/components/icons";

const ITEM_FIELDS_BY_TYPE: Record<string, { name: string; label: string; type: "text" | "textarea" }[]> = {
  list: [
    { name: "label", label: "Label", type: "text" },
    { name: "value", label: "Value", type: "text" },
  ],
  faqList: [
    { name: "question", label: "Question", type: "text" },
    { name: "answer", label: "Answer", type: "textarea" },
  ],
  serviceList: [
    { name: "icon", label: "Icon (lucide-react name)", type: "text" },
    { name: "title", label: "Title", type: "text" },
    { name: "description", label: "Description", type: "textarea" },
  ],
  timelineList: [
    { name: "year", label: "Year / Period", type: "text" },
    { name: "title", label: "Title", type: "text" },
    { name: "place", label: "Place", type: "text" },
    { name: "description", label: "Description", type: "textarea" },
  ],
  statList: [
    { name: "icon", label: "Icon (lucide-react name)", type: "text" },
    { name: "label", label: "Label", type: "text" },
    { name: "value", label: "Value", type: "text" },
  ],
  // href intentionally omitted — nav routes are fixed in code, only the
  // visible label (and order / visibility, via reorder/remove) is editable.
  navList: [{ name: "label", label: "Label", type: "text" }],
};

const EMPTY_ITEM_BY_TYPE: Record<string, Record<string, string>> = {
  list: { label: "", value: "" },
  faqList: { question: "", answer: "" },
  serviceList: { icon: "Stethoscope", title: "", description: "" },
  timelineList: { year: "", title: "", place: "", description: "" },
  statList: { icon: "Star", label: "", value: "" },
  navList: { label: "New Link", href: "/" },
};

function isListType(type: FieldDef["type"]) {
  return (
    type === "list" ||
    type === "faqList" ||
    type === "serviceList" ||
    type === "timelineList" ||
    type === "statList" ||
    type === "navList"
  );
}

export function ContentEditor({ section }: { section: string }) {
  const config = CMS_SCHEMA_MAP[section];
  const { data, mutate } = useSWR<Record<string, unknown>>(`/api/content/${section}`);
  const [values, setValues] = useState<Record<string, unknown> | null>(null);
  const [saving, setSaving] = useState(false);

  // Adjust state during render (React-recommended pattern) instead of an
  // effect: seed the editable draft once, the first time data arrives.
  if (data && values === null) {
    setValues(data);
  }

  if (!config) return <Card>Unknown section.</Card>;
  if (!values) return <Card>Loading...</Card>;

  function setField(name: string, value: unknown) {
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSave() {
    setSaving(true);
    try {
      await postJSON(`/api/content/${section}`, values, "PUT");
      toast.success("Content updated");
      mutate();
    } catch {
      toast.error("Couldn't save changes.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Card>
      <h1 className="font-display text-xl font-bold text-ink">{config.label}</h1>
      <p className="mt-1 text-sm text-muted">{config.description}</p>

      <div className="mt-6 space-y-6">
        {config.fields.map((field) => {
          const value = values![field.name];

          if (field.type === "image") {
            return (
              <ImageUpload
                key={field.name}
                label={field.label}
                value={(value as string) || ""}
                onChange={(url) => setField(field.name, url)}
              />
            );
          }

          if (field.type === "textarea" && (field.name === "bio" || field.name === "credentials")) {
            // Stored as string[] — edited as newline-separated text
            const text = Array.isArray(value) ? (value as string[]).join("\n") : "";
            return (
              <div key={field.name}>
                <label className="mb-1.5 block text-sm font-medium text-ink-soft">{field.label}</label>
                <Textarea
                  rows={5}
                  value={text}
                  onChange={(e) => setField(field.name, e.target.value.split("\n"))}
                />
              </div>
            );
          }

          if (field.type === "textarea") {
            return (
              <div key={field.name}>
                <label className="mb-1.5 block text-sm font-medium text-ink-soft">{field.label}</label>
                <Textarea
                  rows={3}
                  value={(value as string) || ""}
                  onChange={(e) => setField(field.name, e.target.value)}
                />
              </div>
            );
          }

          if (isListType(field.type)) {
            const items = Array.isArray(value) ? (value as Record<string, unknown>[]) : [];
            return (
              <div key={field.name}>
                <label className="mb-2 block text-sm font-medium text-ink-soft">{field.label}</label>
                <ArrayFieldEditor
                  items={items}
                  onChange={(newItems) => setField(field.name, newItems)}
                  itemFields={ITEM_FIELDS_BY_TYPE[field.type]}
                  emptyItem={EMPTY_ITEM_BY_TYPE[field.type]}
                  itemLabel={(item, i) =>
                    (item.title as string) || (item.label as string) || (item.question as string) || `Item ${i + 1}`
                  }
                />
              </div>
            );
          }

          return (
            <div key={field.name}>
              <label className="mb-1.5 block text-sm font-medium text-ink-soft">{field.label}</label>
              <Input value={(value as string) || ""} onChange={(e) => setField(field.name, e.target.value)} />
            </div>
          );
        })}
      </div>

      <Button variant="primary" className="mt-8" loading={saving} onClick={handleSave}>
        <Save className="size-4" />
        Save Changes
      </Button>
    </Card>
  );
}
