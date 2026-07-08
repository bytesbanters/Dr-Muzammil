"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { DoctorImage } from "@/components/ui/DoctorImage";
import { Sparkles, ArrowRight, ShieldCheck } from "@/components/icons";

type HeroContent = {
  badge?: string;
  headline?: string;
  subheadline?: string;
  primaryCta?: string;
  secondaryCta?: string;
  image?: string;
  stats?: { label: string; value: string }[];
};

const easeOut = [0.22, 1, 0.36, 1] as const;

export function Hero({ content }: { content: HeroContent }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary-50/60 via-surface to-surface">
      <div className="pointer-events-none absolute -top-24 -right-24 size-96 rounded-full bg-primary-200/30 blur-3xl" />
      <div className="pointer-events-none absolute top-40 -left-24 size-72 rounded-full bg-accent-400/10 blur-3xl" />

      <div className="container-app relative grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: easeOut }}
        >
          {content.badge && (
            <Badge variant="accent" className="mb-6">
              <Sparkles className="size-3.5" />
              {content.badge}
            </Badge>
          )}
          <h1 className="font-display text-4xl font-bold leading-[1.1] text-ink sm:text-5xl lg:text-[3.25rem]">
            {content.headline}
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
            {content.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link href="/book-appointment">
              <Button variant="accent" size="lg">
                {content.primaryCta || "Book an Appointment"}
                <ArrowRight className="size-4" />
              </Button>
            </Link>
            <Link href="/about">
              <Button variant="outline" size="lg">
                {content.secondaryCta || "Learn More"}
              </Button>
            </Link>
          </div>

          <div className="mt-6 flex items-center gap-2 text-sm text-muted">
            <ShieldCheck className="size-4 text-primary-600" />
            Secure video consultations · Google sign-in
          </div>

          {content.stats && content.stats.length > 0 && (
            <div className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-border-soft pt-8">
              {content.stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1, ease: easeOut }}
                >
                  <p className="font-display text-2xl font-bold text-primary-700 sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs leading-tight text-muted">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: easeOut }}
          whileHover={{ y: -4 }}
          className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem] border border-border-soft shadow-xl shadow-primary-900/10 transition-shadow duration-300 hover:shadow-2xl lg:max-w-none"
        >
          <DoctorImage
            src={content.image || "/images/doctor/doctor-profile.jpg"}
            alt="Dr. Muzammil Sarab"
            priority
          />
        </motion.div>
      </div>
    </section>
  );
}
