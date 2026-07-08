"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  CalendarClock,
  Inbox,
  FileText,
  ClipboardList,
  Users,
  Stethoscope,
  ExternalLink,
  Quote,
} from "@/components/icons";

const NAV = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/admin/appointments", label: "Appointments", icon: CalendarClock },
  { href: "/admin/queries", label: "Queries", icon: Inbox },
  { href: "/admin/availability", label: "Availability", icon: ClipboardList },
  { href: "/admin/content", label: "Site Content", icon: FileText },
  { href: "/admin/blog", label: "Blog Posts", icon: FileText },
  { href: "/admin/testimonials", label: "Testimonials", icon: Quote },
  { href: "/admin/admins", label: "Admins", icon: Users },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 shrink-0 border-r border-border-soft bg-surface lg:block">
      <div className="flex h-16 items-center gap-2.5 border-b border-border-soft px-6">
        <span className="flex size-9 items-center justify-center rounded-full bg-primary-700 text-white">
          <Stethoscope className="size-4" />
        </span>
        <span className="font-display text-sm font-semibold text-ink">Admin Panel</span>
      </div>
      <nav className="space-y-1 p-4">
        {NAV.map((item) => {
          const isActive = item.exact ? pathname === item.href : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary-50 text-primary-700"
                  : "text-ink-soft hover:bg-surface-alt hover:text-ink"
              )}
            >
              <item.icon className="size-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="mt-4 border-t border-border-soft p-4">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium text-muted hover:bg-surface-alt"
        >
          <ExternalLink className="size-4" />
          View Live Site
        </Link>
      </div>
    </aside>
  );
}
