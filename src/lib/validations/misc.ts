import { z } from "zod";

export const blogPostSchema = z.object({
  title: z.string().trim().min(3, "Title is required"),
  slug: z.string().trim().optional().or(z.literal("")),
  excerpt: z.string().trim().min(10, "Excerpt is required"),
  content: z.string().trim().min(20, "Content is required"),
  coverImage: z.string().trim().optional().or(z.literal("")),
  tags: z.array(z.string()).default([]),
  isPublished: z.boolean().default(false),
});

export const testimonialSchema = z.object({
  patientName: z.string().trim().min(2, "Name is required"),
  patientImage: z.string().trim().optional().or(z.literal("")),
  rating: z.number().int().min(1).max(5),
  quote: z.string().trim().min(10, "Quote is required"),
  isPublished: z.boolean().default(true),
  order: z.number().int().default(0),
});

export const addAdminSchema = z.object({
  email: z.string().trim().email("Please enter a valid email"),
});

export type BlogPostInput = z.infer<typeof blogPostSchema>;
export type TestimonialInput = z.infer<typeof testimonialSchema>;
