import type { Metadata } from "next";
import { getTestimonials } from "@/lib/content";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = { title: "Testimonials" };

export default async function TestimonialsPage() {
  const testimonials = await getTestimonials();

  return (
    <>
      <div className="container-app pt-16 pb-4 text-center sm:pt-20">
        <h1 className="font-display text-4xl font-bold text-ink">Patient Testimonials</h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-muted">
          Real experiences from patients treated in-person and online.
        </p>
      </div>
      <TestimonialsSection testimonials={testimonials} heading="" subheading="" />
      <CtaBanner />
    </>
  );
}
