"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { signIn, signOut, useSession } from "next-auth/react";
import { cn } from "@/lib/utils";
import { NAV_LINKS, SITE_NAME } from "@/lib/constants";
import { Button } from "@/components/ui/Button";
import {
  Menu,
  X,
  Stethoscope,
  LogOut,
  LayoutDashboard,
  ShieldCheck,
} from "@/components/icons";

export function Navbar({
  siteName = SITE_NAME,
  navLinks = NAV_LINKS,
}: {
  siteName?: string;
  navLinks?: readonly { href: string; label: string }[];
}) {
  const pathname = usePathname();
  const { data: session, status } = useSession();
  const [open, setOpen] = useState(false);

  const isAdmin = session?.user?.role === "admin";

  return (
    <header className="sticky top-0 z-50 border-b border-border-soft bg-surface/80 backdrop-blur-md">
      <nav className="container-app flex h-[4.5rem] items-center justify-between py-3">
        <Link href="/" className="flex items-center gap-2.5 shrink-0" onClick={() => setOpen(false)}>
          <span className="flex size-10 items-center justify-center rounded-full bg-primary-700 text-white">
            <Stethoscope className="size-5" />
          </span>
          <span className="font-display text-lg font-semibold text-ink leading-tight">
            {siteName}
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition-colors hover:bg-surface-alt hover:text-primary-700",
                pathname === link.href ? "text-primary-700" : "text-ink-soft"
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          {status === "authenticated" ? (
            <div className="flex items-center gap-2">
              {isAdmin && (
                <Link href="/admin">
                  <Button variant="ghost" size="sm">
                    <ShieldCheck className="size-4" />
                    Admin
                  </Button>
                </Link>
              )}
              <Link href="/dashboard">
                <Button variant="outline" size="sm">
                  <LayoutDashboard className="size-4" />
                  My Appointments
                </Button>
              </Link>
              {session.user?.image ? (
                <Image
                  src={session.user.image}
                  alt={session.user.name || "Account"}
                  width={36}
                  height={36}
                  className="rounded-full border border-border"
                />
              ) : null}
              <Button variant="ghost" size="icon" onClick={() => signOut()} title="Sign out">
                <LogOut className="size-4" />
              </Button>
            </div>
          ) : (
            <Button variant="ghost" size="sm" onClick={() => signIn("google")}>
              Sign in
            </Button>
          )}
          <Link href="/book-appointment">
            <Button variant="accent" size="sm">
              Book Appointment
            </Button>
          </Link>
        </div>

        <button
          className="flex size-10 items-center justify-center rounded-full text-ink-soft hover:bg-surface-alt lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      <div
        className={cn(
          "overflow-hidden border-t border-border-soft bg-surface transition-[max-height] duration-300 ease-in-out lg:hidden",
          open ? "max-h-[28rem]" : "max-h-0 border-t-0"
        )}
      >
        <div className="container-app flex flex-col gap-1 py-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={cn(
                "rounded-lg px-4 py-2.5 text-sm font-medium",
                pathname === link.href
                  ? "bg-primary-50 text-primary-700"
                  : "text-ink-soft hover:bg-surface-alt"
              )}
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-2 flex flex-col gap-2 border-t border-border-soft pt-3">
            {status === "authenticated" ? (
              <>
                {isAdmin && (
                  <Link href="/admin" onClick={() => setOpen(false)}>
                    <Button variant="ghost" size="sm" className="w-full justify-start">
                      <ShieldCheck className="size-4" />
                      Admin Panel
                    </Button>
                  </Link>
                )}
                <Link href="/dashboard" onClick={() => setOpen(false)}>
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <LayoutDashboard className="size-4" />
                    My Appointments
                  </Button>
                </Link>
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full justify-start"
                  onClick={() => signOut()}
                >
                  <LogOut className="size-4" />
                  Sign out
                </Button>
              </>
            ) : (
              <Button variant="outline" size="sm" onClick={() => signIn("google")}>
                Sign in with Google
              </Button>
            )}
            <Link href="/book-appointment" onClick={() => setOpen(false)}>
              <Button variant="accent" size="sm" className="w-full">
                Book Appointment
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
