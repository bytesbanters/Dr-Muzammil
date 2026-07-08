import { Badge } from "@/components/ui/Badge";
import { Clock, CheckCircle2, XCircle, CalendarCheck2, X } from "@/components/icons";

const STATUS_CONFIG = {
  pending: { variant: "warning" as const, label: "Pending", icon: Clock },
  approved: { variant: "success" as const, label: "Approved", icon: CheckCircle2 },
  rejected: { variant: "danger" as const, label: "Rejected", icon: XCircle },
  completed: { variant: "primary" as const, label: "Completed", icon: CalendarCheck2 },
  cancelled: { variant: "neutral" as const, label: "Cancelled", icon: X },
  new: { variant: "warning" as const, label: "New", icon: Clock },
  read: { variant: "primary" as const, label: "Read", icon: CheckCircle2 },
  resolved: { variant: "success" as const, label: "Resolved", icon: CheckCircle2 },
};

export function StatusBadge({ status }: { status: keyof typeof STATUS_CONFIG }) {
  const config = STATUS_CONFIG[status] ?? STATUS_CONFIG.pending;
  const Icon = config.icon;
  return (
    <Badge variant={config.variant}>
      <Icon className="size-3" />
      {config.label}
    </Badge>
  );
}
