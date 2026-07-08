import { WeeklyScheduleEditor } from "@/components/admin/WeeklyScheduleEditor";
import { OffDayManager } from "@/components/admin/OffDayManager";

export default function AdminAvailabilityPage() {
  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">Availability</h1>
      <p className="mt-1 text-sm text-muted">
        Set your weekly consultation hours and block off specific dates.
      </p>

      <div className="mt-6 space-y-6">
        <WeeklyScheduleEditor />
        <OffDayManager />
      </div>
    </div>
  );
}
