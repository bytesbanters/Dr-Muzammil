export type FieldType = "text" | "textarea" | "image" | "list" | "faqList" | "serviceList" | "timelineList" | "statList" | "navList";

export type FieldDef = {
  name: string;
  label: string;
  type: FieldType;
};

export type SectionConfig = {
  label: string;
  description: string;
  fields: FieldDef[];
};

export const CMS_SCHEMA_MAP: Record<string, SectionConfig> = {
  siteSettings: {
    label: "Site Settings",
    description: "Site name, tagline, nav menu, and where new bookings/queries get emailed.",
    fields: [
      { name: "siteName", label: "Site Name", type: "text" },
      { name: "siteTagline", label: "Tagline", type: "text" },
      { name: "notificationEmail", label: "Notification Email", type: "text" },
      { name: "navLinks", label: "Nav Menu Labels", type: "navList" },
    ],
  },
  hero: {
    label: "Hero Section",
    description: "The homepage header — first thing visitors see.",
    fields: [
      { name: "badge", label: "Badge Text", type: "text" },
      { name: "headline", label: "Headline", type: "text" },
      { name: "subheadline", label: "Subheadline", type: "textarea" },
      { name: "primaryCta", label: "Primary Button Text", type: "text" },
      { name: "secondaryCta", label: "Secondary Button Text", type: "text" },
      { name: "image", label: "Hero Image", type: "image" },
      { name: "stats", label: "Quick Stats (3 shown under text)", type: "list" },
    ],
  },
  about: {
    label: "About Page",
    description: "Bio, credentials, and philosophy shown on the About page.",
    fields: [
      { name: "heading", label: "Heading", type: "text" },
      { name: "subheading", label: "Subheading", type: "text" },
      { name: "image", label: "Photo", type: "image" },
      { name: "bio", label: "Bio Paragraphs (one per line)", type: "textarea" },
      { name: "credentials", label: "Credentials (one per line)", type: "textarea" },
      { name: "philosophy", label: "Philosophy Quote", type: "textarea" },
    ],
  },
  services: {
    label: "Services",
    description: "The services/specialties grid.",
    fields: [
      { name: "heading", label: "Heading", type: "text" },
      { name: "subheading", label: "Subheading", type: "textarea" },
      { name: "items", label: "Services", type: "serviceList" },
    ],
  },
  experience: {
    label: "Education & Experience",
    description: "Timeline shown on the About page.",
    fields: [
      { name: "heading", label: "Heading", type: "text" },
      { name: "subheading", label: "Subheading", type: "textarea" },
      { name: "items", label: "Timeline Entries", type: "timelineList" },
    ],
  },
  stats: {
    label: "Stats Banner",
    description: "The number highlights banner on the homepage.",
    fields: [
      { name: "heading", label: "Heading", type: "text" },
      { name: "items", label: "Stats", type: "statList" },
    ],
  },
  faqs: {
    label: "FAQs",
    description: "Frequently asked questions.",
    fields: [
      { name: "heading", label: "Heading", type: "text" },
      { name: "subheading", label: "Subheading", type: "textarea" },
      { name: "items", label: "Questions", type: "faqList" },
    ],
  },
  contactInfo: {
    label: "Contact Info",
    description: "Shown in the footer and Contact page.",
    fields: [
      { name: "address", label: "Address", type: "text" },
      { name: "phone", label: "Phone", type: "text" },
      { name: "email", label: "Email", type: "text" },
      { name: "hoursNote", label: "Availability Note", type: "text" },
    ],
  },
  socialLinks: {
    label: "Social Links",
    description: "Shown in the footer.",
    fields: [
      { name: "facebook", label: "Facebook URL", type: "text" },
      { name: "instagram", label: "Instagram URL", type: "text" },
      { name: "linkedin", label: "LinkedIn URL", type: "text" },
      { name: "youtube", label: "YouTube URL", type: "text" },
    ],
  },
  seo: {
    label: "SEO",
    description: "Default meta title/description/keywords.",
    fields: [
      { name: "title", label: "Meta Title", type: "text" },
      { name: "description", label: "Meta Description", type: "textarea" },
      { name: "keywords", label: "Keywords (comma separated)", type: "text" },
    ],
  },
};
