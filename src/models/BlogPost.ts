import { Schema, model, models, type InferSchemaType } from "mongoose";
import { slugify } from "@/lib/utils";

const BlogPostSchema = new Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    excerpt: { type: String, required: true },
    content: { type: String, required: true }, // Markdown
    coverImage: { type: String },
    tags: { type: [String], default: [] },
    isPublished: { type: Boolean, default: false },
    publishedAt: { type: Date },
    author: { type: String, default: "Dr. Muzammil Sarab" },
  },
  { timestamps: true, collection: "blogposts" }
);

BlogPostSchema.pre("validate", function () {
  if (!this.slug && this.title) {
    this.slug = slugify(this.title);
  }
});

BlogPostSchema.index({ isPublished: 1, publishedAt: -1 });

export type BlogPostDoc = InferSchemaType<typeof BlogPostSchema>;

export const BlogPost = models.BlogPost || model("BlogPost", BlogPostSchema);
