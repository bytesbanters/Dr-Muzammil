import Link from "next/link";
import { Stethoscope, ArrowRight, getIconByName } from "@/components/icons";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { AnimatedSection } from "@/components/motion/AnimatedSection";
import { StaggerList, StaggerItem } from "@/components/motion/StaggerList";

type ServiceItem = { icon?: string; title: string; description: string };
type ServicesContent = { heading?: string; subheading?: string; items?: ServiceItem[] };

export function ServicesGrid({
  content,
  showAll = false,
}: {
  content: ServicesContent;
  showAll?: boolean;
}) {
  const items = content.items || [];
  const visible = showAll ? items : items.slice(0, 6);

  return (
    <section className="py-20 sm:py-24">
      <div className="container-app">
        <AnimatedSection className="mx-auto max-w-2xl text-center">
          {content.heading && (
            <h2 className="font-display text-3xl font-bold text-ink sm:text-4xl">
              {content.heading}
            </h2>
          )}
          {content.subheading && (
            <p className="mt-4 text-lg text-muted">{content.subheading}</p>
          )}
        </AnimatedSection>

        <StaggerList className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((service) => {
            const Icon = getIconByName(service.icon, Stethoscope);
            return (
              <StaggerItem key={service.title}>
                <Card className="group h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary-900/[0.06]">
                  <span className="flex size-12 items-center justify-center rounded-xl bg-primary-50 text-primary-700 transition-colors group-hover:bg-primary-700 group-hover:text-white">
                    <Icon className="size-6" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold text-ink">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{service.description}</p>
                </Card>
              </StaggerItem>
            );
          })}
        </StaggerList>

        {!showAll && items.length > 6 && (
          <div className="mt-12 text-center">
            <Link href="/services">
              <Button variant="outline" size="lg">
                View All Services
                <ArrowRight className="size-4" />
              </Button>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
