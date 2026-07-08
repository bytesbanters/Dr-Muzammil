import { Card } from "@/components/ui/Card";
import { Quote, Star } from "@/components/icons";
import { AnimatedSection } from "@/components/motion/AnimatedSection";
import { StaggerList, StaggerItem } from "@/components/motion/StaggerList";

export type Testimonial = {
  _id: string;
  patientName: string;
  patientImage?: string;
  rating: number;
  quote: string;
};

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  const initials = testimonial.patientName
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <Card className="flex h-full flex-col">
      <Quote className="size-8 text-primary-200" />
      <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-soft">
        &ldquo;{testimonial.quote}&rdquo;
      </p>
      <div className="mt-6 flex items-center gap-3 border-t border-border-soft pt-5">
        <span className="flex size-10 items-center justify-center rounded-full bg-primary-100 text-sm font-semibold text-primary-800">
          {initials}
        </span>
        <div>
          <p className="text-sm font-semibold text-ink">{testimonial.patientName}</p>
          <div className="mt-0.5 flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={
                  i < testimonial.rating
                    ? "size-3.5 fill-accent-500 text-accent-500"
                    : "size-3.5 text-border"
                }
              />
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}

export function TestimonialsSection({
  testimonials,
  heading = "What Patients Say",
  subheading = "Real feedback from patients I've had the privilege to care for.",
}: {
  testimonials: Testimonial[];
  heading?: string;
  subheading?: string;
}) {
  if (!testimonials.length) return null;

  return (
    <section className="bg-surface-alt py-20 sm:py-24">
      <div className="container-app">
        {(heading || subheading) && (
          <AnimatedSection className="mx-auto max-w-2xl text-center">
            {heading && (
              <h2 className="font-display text-3xl font-bold text-ink sm:text-4xl">{heading}</h2>
            )}
            {subheading && <p className="mt-4 text-lg text-muted">{subheading}</p>}
          </AnimatedSection>
        )}
        <StaggerList className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t) => (
            <StaggerItem key={t._id}>
              <TestimonialCard testimonial={t} />
            </StaggerItem>
          ))}
        </StaggerList>
      </div>
    </section>
  );
}
