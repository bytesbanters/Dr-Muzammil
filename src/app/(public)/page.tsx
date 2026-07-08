import type { Metadata } from "next";
import { getContent, getTestimonials } from "@/lib/content";
import { Hero } from "@/components/sections/Hero";
import { QuickStats } from "@/components/sections/QuickStats";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "Home",
};

export default async function HomePage() {
  const [hero, services, stats, testimonials] = await Promise.all([
    getContent("hero"),
    getContent("services"),
    getContent("stats"),
    getTestimonials(),
  ]);

  return (
    <>
      <Hero content={hero} />
      <QuickStats content={stats} />
      <ServicesGrid content={services} />
      <TestimonialsSection testimonials={testimonials} />
      <CtaBanner />
    </>
  );
}
