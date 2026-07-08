import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Stethoscope, ArrowLeft } from "@/components/icons";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <span className="flex size-16 items-center justify-center rounded-full bg-primary-50 text-primary-600">
        <Stethoscope className="size-8" />
      </span>
      <h1 className="mt-6 font-display text-6xl font-bold text-ink">404</h1>
      <p className="mt-3 text-lg text-muted">
        We couldn&apos;t find the page you were looking for.
      </p>
      <Link href="/" className="mt-8">
        <Button variant="primary" size="lg">
          <ArrowLeft className="size-4" />
          Back to Home
        </Button>
      </Link>
    </div>
  );
}
