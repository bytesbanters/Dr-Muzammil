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
  Quote,
} from "@/components/icons";

const NAV = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/admin/appointments", label: "Appts", icon: CalendarClock },
  { href: "/admin/queries", label: "Queries", icon: Inbox },
  { href: "/admin/availability", label: "Hours", icon: ClipboardList },
  { href: "/admin/content", label: "Content", icon: FileText },
  { href: "/admin/blog", label: "Blog", icon: FileText },
  { href: "/admin/testimonials", label: "Reviews", icon: Quote },
  { href: "/admin/admins", label: "Admins", icon: Users },
];

export function AdminMobileNav() {
  const pathname = usePathname();

  return (
    <nav className="flex gap-1 overflow-x-auto border-b border-border-soft bg-surface px-3 py-2 lg:hidden">
      {NAV.map((item) => {
        const isActive = item.exact ? pathname === item.href : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium",
              isActive ? "bg-primary-700 text-white" : "bg-surface-alt text-ink-soft"
            )}
          >
            <item.icon className="size-3.5" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
