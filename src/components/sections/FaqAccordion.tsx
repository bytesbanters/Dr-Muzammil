"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown } from "@/components/icons";
import { AnimatedSection } from "@/components/motion/AnimatedSection";

type FaqItem = { question: string; answer: string };
type FaqsContent = { heading?: string; subheading?: string; items?: FaqItem[] };

export function FaqAccordion({ content }: { content: FaqsContent }) {
  const items = content.items || [];
  if (!items.length) return null;

  return (
    <section className="py-20 sm:py-24">
      <div className="container-app">
        <AnimatedSection className="mx-auto max-w-2xl text-center">
          {content.heading && (
            <h2 className="font-display text-3xl font-bold text-ink sm:text-4xl">
              {content.heading}
            </h2>
          )}
          {content.subheading && <p className="mt-4 text-lg text-muted">{content.subheading}</p>}
        </AnimatedSection>

        <Accordion.Root type="single" collapsible className="mx-auto mt-12 max-w-2xl space-y-3">
          {items.map((item, i) => (
            <Accordion.Item
              key={i}
              value={`item-${i}`}
              className="overflow-hidden rounded-2xl border border-border bg-surface"
            >
              <Accordion.Header>
                <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 px-6 py-4 text-left font-display text-base font-semibold text-ink hover:bg-surface-alt cursor-pointer">
                  {item.question}
                  <ChevronDown className="size-4 shrink-0 text-muted transition-transform duration-200 group-data-[state=open]:rotate-180" />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="overflow-hidden px-6 text-sm leading-relaxed text-muted data-[state=open]:pb-5 data-[state=open]:animate-[accordion-down_200ms_ease-out] data-[state=closed]:animate-[accordion-up_200ms_ease-out]">
                {item.answer}
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>
    </section>
  );
}
