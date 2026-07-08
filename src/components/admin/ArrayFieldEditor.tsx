"use client";

import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";
import { Plus, Trash2, ChevronDown, ChevronRight as ChevronUp } from "@/components/icons";

type ItemField = { name: string; label: string; type: "text" | "textarea" };

export function ArrayFieldEditor<T extends Record<string, unknown>>({
  items,
  onChange,
  itemFields,
  emptyItem,
  itemLabel,
}: {
  items: T[];
  onChange: (items: T[]) => void;
  itemFields: ItemField[];
  emptyItem: T;
  itemLabel: (item: T, index: number) => string;
}) {
  function updateItem(index: number, field: string, value: string) {
    onChange(items.map((item, i) => (i === index ? { ...item, [field]: value } : item)));
  }

  function removeItem(index: number) {
    onChange(items.filter((_, i) => i !== index));
  }

  function moveItem(index: number, direction: -1 | 1) {
    const newIndex = index + direction;
    if (newIndex < 0 || newIndex >= items.length) return;
    const copy = [...items];
    [copy[index], copy[newIndex]] = [copy[newIndex], copy[index]];
    onChange(copy);
  }

  return (
    <div className="space-y-3">
      {items.map((item, index) => (
        <div key={index} className="rounded-xl border border-border-soft p-4">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-xs font-semibold tracking-wide text-muted uppercase">
              {itemLabel(item, index)}
            </p>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon" onClick={() => moveItem(index, -1)} disabled={index === 0}>
                <ChevronUp className="size-3.5 -rotate-90" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => moveItem(index, 1)}
                disabled={index === items.length - 1}
              >
                <ChevronDown className="size-3.5" />
              </Button>
              <Button variant="ghost" size="icon" onClick={() => removeItem(index)}>
                <Trash2 className="size-3.5 text-danger" />
              </Button>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {itemFields.map((f) => (
              <div key={f.name} className={f.type === "textarea" ? "sm:col-span-2" : ""}>
                <label className="mb-1 block text-xs font-medium text-ink-soft">{f.label}</label>
                {f.type === "textarea" ? (
                  <Textarea
                    rows={2}
                    value={(item[f.name] as string) || ""}
                    onChange={(e) => updateItem(index, f.name, e.target.value)}
                  />
                ) : (
                  <Input
                    value={(item[f.name] as string) || ""}
                    onChange={(e) => updateItem(index, f.name, e.target.value)}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
      <Button variant="outline" size="sm" onClick={() => onChange([...items, emptyItem])}>
        <Plus className="size-3.5" />
        Add Item
      </Button>
    </div>
  );
}
