"use client";

import { motion } from "motion/react";
import { GraduationCap } from "@/components/icons";
import { AnimatedSection } from "@/components/motion/AnimatedSection";

type TimelineItem = { year: string; title: string; place: string; description: string };
type ExperienceContent = { heading?: string; subheading?: string; items?: TimelineItem[] };

export function Timeline({ content }: { content: ExperienceContent }) {
  const items = content.items || [];
  if (!items.length) return null;

  return (
    <section className="bg-surface-alt py-20 sm:py-24">
      <div className="container-app">
        <AnimatedSection className="mx-auto max-w-2xl text-center">
          {content.heading && (
            <h2 className="font-display text-3xl font-bold text-ink sm:text-4xl">
              {content.heading}
            </h2>
          )}
          {content.subheading && <p className="mt-4 text-lg text-muted">{content.subheading}</p>}
        </AnimatedSection>

        <div className="mx-auto mt-14 max-w-2xl">
          <ol className="relative border-l-2 border-primary-100 pl-8">
            {items.map((item, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] as const }}
                className={i === items.length - 1 ? "pb-0" : "pb-10"}
              >
                <span className="absolute -left-[11px] flex size-5 items-center justify-center rounded-full bg-primary-700 ring-4 ring-surface-alt">
                  <GraduationCap className="size-3 text-white" />
                </span>
                <p className="text-xs font-semibold tracking-wide text-primary-700 uppercase">
                  {item.year}
                </p>
                <h3 className="mt-1 font-display text-lg font-semibold text-ink">{item.title}</h3>
                <p className="text-sm font-medium text-muted">{item.place}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.description}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
