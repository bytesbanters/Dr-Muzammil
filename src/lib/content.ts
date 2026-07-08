import { dbConnect, isDbConfigured } from "@/lib/db";
import { ContentSection, type ContentSectionName } from "@/models/ContentSection";
import { Testimonial } from "@/models/Testimonial";
import { BlogPost } from "@/models/BlogPost";
import { defaultContent, defaultTestimonials, defaultBlogPosts } from "@/lib/content-defaults";

/** Fetches a CMS section from MongoDB and shallow-merges it over the hardcoded
 * defaults, so partially-filled (or entirely absent) content never renders blank. */
export async function getContent<T = Record<string, unknown>>(
  section: ContentSectionName
): Promise<T> {
  const fallback = defaultContent[section] as T;
  if (!isDbConfigured()) return fallback;

  try {
    await dbConnect();
    const doc = await ContentSection.findOne({ section }).lean();
    if (!doc || !doc.data) return fallback;
    return { ...fallback, ...(doc.data as object) } as T;
  } catch {
    return fallback;
  }
}

export type SiteSettings = {
  siteName: string;
  siteTagline: string;
  notificationEmail: string;
  navLinks: { label: string; href: string }[];
};

export async function getSiteSettings(): Promise<SiteSettings> {
  return getContent<SiteSettings>("siteSettings");
}

export async function getAllContent() {
  const sections = Object.keys(defaultContent) as ContentSectionName[];
  const entries = await Promise.all(
    sections.map(async (section) => [section, await getContent(section)] as const)
  );
  return Object.fromEntries(entries) as Record<ContentSectionName, Record<string, unknown>>;
}

export async function getTestimonials({ publishedOnly = true } = {}) {
  if (!isDbConfigured()) return defaultTestimonials;

  try {
    await dbConnect();
    const query = publishedOnly ? { isPublished: true } : {};
    const docs = await Testimonial.find(query).sort({ order: 1, createdAt: -1 }).lean();
    if (!docs.length) return defaultTestimonials;
    return docs.map((d) => ({ ...d, _id: String(d._id) }));
  } catch {
    return defaultTestimonials;
  }
}

export async function getBlogPosts({ publishedOnly = true } = {}) {
  if (!isDbConfigured()) return defaultBlogPosts;

  try {
    await dbConnect();
    const query = publishedOnly ? { isPublished: true } : {};
    const docs = await BlogPost.find(query).sort({ publishedAt: -1, createdAt: -1 }).lean();
    if (!docs.length) return defaultBlogPosts;
    return docs.map((d) => ({ ...d, _id: String(d._id) }));
  } catch {
    return defaultBlogPosts;
  }
}

export async function getBlogPostBySlug(slug: string) {
  if (isDbConfigured()) {
    try {
      await dbConnect();
      const doc = await BlogPost.findOne({ slug }).lean();
      if (doc) return { ...doc, _id: String(doc._id) };
    } catch {
      // fall through to defaults
    }
  }
  return defaultBlogPosts.find((p) => p.slug === slug) ?? null;
}
