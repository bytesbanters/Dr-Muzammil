import { Suspense } from "react";
import { LoginCard } from "@/components/auth/LoginCard";
import { getSiteSettings } from "@/lib/content";

export default async function LoginPage() {
  const { siteName } = await getSiteSettings();

  return (
    <div className="flex min-h-screen items-center justify-center bg-surface-alt px-6">
      <Suspense fallback={null}>
        <LoginCard siteName={siteName} />
      </Suspense>
    </div>
  );
}
