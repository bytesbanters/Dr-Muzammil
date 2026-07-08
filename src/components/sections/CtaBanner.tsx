import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { CalendarCheck2, ArrowRight } from "@/components/icons";
import { AnimatedSection } from "@/components/motion/AnimatedSection";

export function CtaBanner({
  heading = "Ready to Feel Better?",
  subheading = "Book an in-person or online video consultation in just a few minutes.",
}: {
  heading?: string;
  subheading?: string;
}) {
  return (
    <section className="py-20 sm:py-24">
      <div className="container-app">
        <AnimatedSection className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-800 via-primary-700 to-primary-900 px-8 py-16 text-center sm:px-16">
          <div className="pointer-events-none absolute -top-16 -right-16 size-64 rounded-full bg-accent-400/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-16 size-64 rounded-full bg-primary-400/20 blur-3xl" />

          <span className="relative mx-auto flex size-14 items-center justify-center rounded-full bg-white/10 text-accent-400">
            <CalendarCheck2 className="size-7" />
          </span>
          <h2 className="relative mt-6 font-display text-3xl font-bold text-white sm:text-4xl">
            {heading}
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-primary-100">{subheading}</p>
          <div className="relative mt-8">
            <Link href="/book-appointment">
              <Button variant="accent" size="lg">
                Book an Appointment
                <ArrowRight className="size-4" />
              </Button>
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
