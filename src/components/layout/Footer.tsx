import Link from "next/link";
import {
  Stethoscope,
  MapPin,
  Phone,
  Mail,
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
} from "@/components/icons";
import { NAV_LINKS, SITE_NAME, SITE_TAGLINE } from "@/lib/constants";

const socialIconMap = {
  facebook: Facebook,
  instagram: Instagram,
  linkedin: Linkedin,
  youtube: Youtube,
};

export function Footer({
  contactInfo,
  socialLinks,
  siteName = SITE_NAME,
  siteTagline = SITE_TAGLINE,
  navLinks = NAV_LINKS,
}: {
  contactInfo?: { address?: string; phone?: string; email?: string };
  socialLinks?: Partial<Record<keyof typeof socialIconMap, string>>;
  siteName?: string;
  siteTagline?: string;
  navLinks?: readonly { href: string; label: string }[];
}) {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-border-soft bg-surface-alt">
      <div className="container-app grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex size-10 items-center justify-center rounded-full bg-primary-700 text-white">
              <Stethoscope className="size-5" />
            </span>
            <span className="font-display text-lg font-semibold text-ink">{siteName}</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">{siteTagline}</p>
          {socialLinks && (
            <div className="mt-5 flex gap-3">
              {Object.entries(socialLinks).map(([key, url]) => {
                const Icon = socialIconMap[key as keyof typeof socialIconMap];
                if (!url || !Icon) return null;
                return (
                  <a
                    key={key}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex size-9 items-center justify-center rounded-full border border-border bg-surface text-muted transition-colors hover:border-primary-300 hover:text-primary-700"
                  >
                    <Icon className="size-4" />
                  </a>
                );
              })}
            </div>
          )}
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold tracking-wide text-ink uppercase">
            Quick Links
          </h4>
          <ul className="mt-4 space-y-2.5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-muted transition-colors hover:text-primary-700"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold tracking-wide text-ink uppercase">
            Get in Touch
          </h4>
          <ul className="mt-4 space-y-3 text-sm text-muted">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-primary-600" />
              <span>{contactInfo?.address || "General Hospital, Lahore, Pakistan"}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="size-4 shrink-0 text-primary-600" />
              <span>{contactInfo?.phone || "+92 300 1234567"}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="size-4 shrink-0 text-primary-600" />
              <span>{contactInfo?.email || "contact@drmuzammilsarab.com"}</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold tracking-wide text-ink uppercase">
            Legal
          </h4>
          <ul className="mt-4 space-y-2.5">
            <li>
              <Link href="/privacy" className="text-sm text-muted hover:text-primary-700">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="text-sm text-muted hover:text-primary-700">
                Terms of Service
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border-soft py-6">
        <p className="container-app text-center text-xs text-muted">
          &copy; {year} {siteName}. All rights reserved. This site is for scheduling and
          informational purposes and is not a substitute for emergency medical care.
        </p>
      </div>
    </footer>
  );
}
