import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { AdminMobileNav } from "@/components/admin/AdminMobileNav";
import { SignOutButton } from "@/components/layout/SignOutButton";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session?.user) redirect("/login?callbackUrl=/admin");
  if (session.user.role !== "admin") redirect("/");

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-border-soft bg-surface px-6">
          <p className="text-sm text-muted">
            Signed in as <span className="font-medium text-ink">{session.user.email}</span>
          </p>
          <SignOutButton />
        </header>
        <AdminMobileNav />
        <main className="flex-1 bg-surface-alt p-6">{children}</main>
      </div>
    </div>
  );
}
