import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = { title: "Services" };

export default async function ServicesPage() {
  const [services, faqs] = await Promise.all([getContent("services"), getContent("faqs")]);

  return (
    <>
      <ServicesGrid content={services} showAll />
      <FaqAccordion content={faqs} />
      <CtaBanner />
    </>
  );
}
