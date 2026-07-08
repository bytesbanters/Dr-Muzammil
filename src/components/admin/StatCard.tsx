import { Card } from "@/components/ui/Card";
import type { Clock } from "@/components/icons";

export function StatCard({
  icon: Icon,
  label,
  value,
  accent,
}: {
  icon: typeof Clock;
  label: string;
  value: number | string;
  accent?: "primary" | "accent" | "success" | "warning";
}) {
  const accentClasses = {
    primary: "bg-primary-50 text-primary-700",
    accent: "bg-accent-400/15 text-accent-700",
    success: "bg-success-bg text-success",
    warning: "bg-warning-bg text-warning",
  }[accent || "primary"];

  return (
    <Card className="flex items-center gap-4">
      <span className={`flex size-12 shrink-0 items-center justify-center rounded-xl ${accentClasses}`}>
        <Icon className="size-6" />
      </span>
      <div>
        <p className="font-display text-2xl font-bold text-ink">{value}</p>
        <p className="text-sm text-muted">{label}</p>
      </div>
    </Card>
  );
}
