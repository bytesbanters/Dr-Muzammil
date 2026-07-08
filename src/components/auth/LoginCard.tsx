"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Stethoscope, ShieldCheck } from "@/components/icons";

function GoogleIcon() {
  return (
    <svg className="size-5" viewBox="0 0 24 24">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1Z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.99.66-2.25 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.85A11 11 0 0 0 12 23Z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09A6.6 6.6 0 0 1 5.5 12c0-.73.12-1.43.34-2.09V7.06H2.18A11 11 0 0 0 1 12c0 1.77.43 3.45 1.18 4.94l3.66-2.85Z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 1.99 14.97 1 12 1a11 11 0 0 0-9.82 6.06l3.66 2.85C6.71 7.31 9.14 5.38 12 5.38Z"
      />
    </svg>
  );
}

export function LoginCard({ siteName }: { siteName: string }) {
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/";

  return (
    <Card className="w-full max-w-sm text-center">
      <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-primary-700 text-white">
        <Stethoscope className="size-7" />
      </span>
      <h1 className="mt-5 font-display text-xl font-bold text-ink">Sign in to {siteName}</h1>
      <p className="mt-2 text-sm text-muted">
        Book appointments, track your requests, and message the clinic.
      </p>

      <Button
        variant="outline"
        size="lg"
        className="mt-6 w-full"
        onClick={() => signIn("google", { callbackUrl })}
      >
        <GoogleIcon />
        Continue with Google
      </Button>

      <div className="mt-6 flex items-center justify-center gap-1.5 text-xs text-muted">
        <ShieldCheck className="size-3.5 text-primary-600" />
        Your data is kept private and secure.
      </div>

      <p className="mt-6 text-xs text-muted">
        By continuing, you agree to our{" "}
        <Link href="/terms" className="text-primary-700 hover:underline">
          Terms
        </Link>{" "}
        and{" "}
        <Link href="/privacy" className="text-primary-700 hover:underline">
          Privacy Policy
        </Link>
        .
      </p>
    </Card>
  );
}
