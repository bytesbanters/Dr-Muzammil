import { Schema, model, models, type InferSchemaType } from "mongoose";

export const CONTENT_SECTIONS = [
  "siteSettings",
  "hero",
  "about",
  "services",
  "experience",
  "stats",
  "faqs",
  "contactInfo",
  "socialLinks",
  "seo",
] as const;

export type ContentSectionName = (typeof CONTENT_SECTIONS)[number];

const ContentSectionSchema = new Schema(
  {
    section: { type: String, required: true, unique: true, enum: CONTENT_SECTIONS },
    data: { type: Schema.Types.Mixed, default: {} },
    updatedBy: { type: String },
  },
  { timestamps: true, collection: "contentsections" }
);

export type ContentSectionDoc = InferSchemaType<typeof ContentSectionSchema>;

export const ContentSection = models.ContentSection || model("ContentSection", ContentSectionSchema);
