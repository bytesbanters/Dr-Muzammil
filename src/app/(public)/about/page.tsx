import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import { AboutBio } from "@/components/sections/AboutBio";
import { Timeline } from "@/components/sections/Timeline";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = { title: "About" };

export default async function AboutPage() {
  const [about, experience] = await Promise.all([
    getContent("about"),
    getContent("experience"),
  ]);

  return (
    <>
      <AboutBio content={about} />
      <Timeline content={experience} />
      <CtaBanner
        heading="Have a Question Before Booking?"
        subheading="Reach out and we'll get back to you as soon as possible."
      />
    </>
  );
}
