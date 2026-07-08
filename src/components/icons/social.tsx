import type { SVGProps } from "react";

/** lucide-react (current version) no longer ships trademarked brand/social
 * logos, so these are small hand-rolled equivalents in the same 24x24,
 * currentColor, stroke-free filled style used across the footer/admin UI. */

export function Facebook(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M13.5 21v-7.5h2.5l.5-3h-3V8.5c0-.9.25-1.5 1.6-1.5H16.5V4.3C16.2 4.26 15.2 4.17 14.1 4.17c-2.3 0-3.9 1.4-3.9 4v2.33H7.7v3h2.5V21h3.3Z" />
    </svg>
  );
}

export function Instagram(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Linkedin(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M6.94 8.5H4V20h2.94V8.5ZM5.47 4a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4ZM20 13.3c0-3-1.6-4.4-3.75-4.4-1.73 0-2.5.95-2.93 1.62V8.5H10.4V20h2.92v-5.94c0-1.57.98-2.06 1.68-2.06.72 0 1.5.4 1.5 2.02V20H20v-6.7Z" />
    </svg>
  );
}

export function Youtube(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="2.5" y="5.5" width="19" height="13" rx="3.5" />
      <path d="M10.5 9.5v5l4.5-2.5-4.5-2.5Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Twitter(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M19 5.3c-.6.3-1.3.5-2 .6a3.4 3.4 0 0 0 1.5-1.9c-.7.4-1.4.7-2.2.9a3.4 3.4 0 0 0-5.8 3.1A9.7 9.7 0 0 1 3.4 4.6a3.4 3.4 0 0 0 1.1 4.5c-.6 0-1.1-.2-1.6-.4v.1c0 1.6 1.2 3 2.7 3.3-.5.1-1 .2-1.5.1.4 1.4 1.7 2.3 3.1 2.4A6.8 6.8 0 0 1 2 16a9.6 9.6 0 0 0 5.2 1.5c6.3 0 9.7-5.2 9.7-9.7v-.4c.7-.5 1.3-1.1 1.8-1.8Z" />
    </svg>
  );
}
