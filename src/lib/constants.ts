// Fallback defaults only — the admin can override site name, tagline, nav
// labels, and the notification email from /admin/content/siteSettings
// without a redeploy. These constants seed that CMS section and are used
// wherever content hasn't loaded yet (e.g. DB not configured).
export const SITE_NAME = "Dr. Muzammil Sarab";
export const SITE_TAGLINE = "ENT Specialist & General Physician";
export const CLINIC_TIMEZONE = "Asia/Karachi";
export const CLINIC_TIMEZONE_LABEL = "Pakistan Time (PKT)";

// Bootstrap super-admin — intentionally env-only. Changing who can grant
// admin access should require a redeploy, not be editable from inside the
// app (that would let an admin re-bootstrap themselves permanently).
export const BOOTSTRAP_ADMIN_EMAIL = (
  process.env.ADMIN_EMAIL || "mohsinrazaojla32@gmail.com"
).toLowerCase();

export const DOCTOR_NOTIFICATION_EMAIL = (
  process.env.DOCTOR_NOTIFICATION_EMAIL || BOOTSTRAP_ADMIN_EMAIL
).toLowerCase();

export const BOOKING_WINDOW_DAYS = 30;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/contact", label: "Contact" },
] as const;
