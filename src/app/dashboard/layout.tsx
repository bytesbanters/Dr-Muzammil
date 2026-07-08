import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { Stethoscope, LayoutDashboard, ShieldCheck } from "@/components/icons";
import { SignOutButton } from "@/components/layout/SignOutButton";
import { getSiteSettings } from "@/lib/content";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session?.user) redirect("/login?callbackUrl=/dashboard");
  const { siteName } = await getSiteSettings();

  return (
    <div className="min-h-screen bg-surface-alt">
      <header className="border-b border-border-soft bg-surface">
        <div className="container-app flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-full bg-primary-700 text-white">
              <Stethoscope className="size-4" />
            </span>
            <span className="font-display text-base font-semibold text-ink">{siteName}</span>
          </Link>
          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-1.5 text-sm font-medium text-ink-soft sm:flex">
              <LayoutDashboard className="size-4" />
              My Appointments
            </span>
            {session.user.role === "admin" && (
              <Link
                href="/admin"
                className="flex items-center gap-1.5 rounded-full bg-primary-50 px-3 py-1.5 text-sm font-medium text-primary-700 hover:bg-primary-100"
              >
                <ShieldCheck className="size-4" />
                Admin
              </Link>
            )}
            <SignOutButton />
          </div>
        </div>
      </header>
      <main className="container-app py-10">{children}</main>
    </div>
  );
}
