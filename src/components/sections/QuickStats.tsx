import { Users, getIconByName } from "@/components/icons";
import { StaggerList, StaggerItem } from "@/components/motion/StaggerList";

type StatItem = { icon?: string; label: string; value: string };
type StatsContent = { heading?: string; items?: StatItem[] };

export function QuickStats({ content }: { content: StatsContent }) {
  const items = content.items || [];
  if (!items.length) return null;

  return (
    <section className="border-y border-border-soft bg-primary-800">
      <StaggerList className="container-app grid grid-cols-2 gap-8 py-14 sm:grid-cols-4">
        {items.map((stat) => {
          const Icon = getIconByName(stat.icon, Users);
          return (
            <StaggerItem key={stat.label} className="flex flex-col items-center text-center">
              <span className="flex size-12 items-center justify-center rounded-full bg-white/10 text-accent-400">
                <Icon className="size-6" />
              </span>
              <p className="mt-4 font-display text-3xl font-bold text-white">{stat.value}</p>
              <p className="mt-1 text-sm text-primary-100">{stat.label}</p>
            </StaggerItem>
          );
        })}
      </StaggerList>
    </section>
  );
}
