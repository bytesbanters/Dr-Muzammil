import { DoctorImage } from "@/components/ui/DoctorImage";
import { BadgeCheck, Quote } from "@/components/icons";
import { AnimatedSection } from "@/components/motion/AnimatedSection";

type AboutContent = {
  heading?: string;
  subheading?: string;
  image?: string;
  bio?: string[];
  credentials?: string[];
  philosophy?: string;
};

export function AboutBio({ content }: { content: AboutContent }) {
  return (
    <section className="py-16 sm:py-24">
      <div className="container-app grid gap-12 lg:grid-cols-2 lg:gap-16">
        <AnimatedSection
          y={16}
          className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem] border border-border-soft shadow-lg shadow-primary-900/10 lg:mx-0 lg:max-w-none"
        >
          <DoctorImage
            src={content.image || "/images/doctor/doctor-profile-coat.jpg"}
            alt="Dr. Muzammil Sarab in clinic"
          />
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          {content.heading && (
            <h1 className="font-display text-3xl font-bold text-ink sm:text-4xl">
              {content.heading}
            </h1>
          )}
          {content.subheading && (
            <p className="mt-2 text-sm font-medium tracking-wide text-primary-700 uppercase">
              {content.subheading}
            </p>
          )}

          <div className="mt-6 space-y-4">
            {(content.bio || []).map((para, i) => (
              <p key={i} className="leading-relaxed text-ink-soft">
                {para}
              </p>
            ))}
          </div>

          {content.credentials && content.credentials.length > 0 && (
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {content.credentials.map((c) => (
                <li key={c} className="flex items-start gap-2.5 text-sm text-ink-soft">
                  <BadgeCheck className="mt-0.5 size-4 shrink-0 text-primary-600" />
                  {c}
                </li>
              ))}
            </ul>
          )}

          {content.philosophy && (
            <div className="mt-8 rounded-2xl bg-primary-50 p-6">
              <Quote className="size-6 text-primary-400" />
              <p className="mt-2 font-display text-lg leading-snug text-primary-900">
                {content.philosophy}
              </p>
            </div>
          )}
        </AnimatedSection>
      </div>
    </section>
  );
}
