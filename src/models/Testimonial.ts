import { Schema, model, models, type InferSchemaType } from "mongoose";

const TestimonialSchema = new Schema(
  {
    patientName: { type: String, required: true },
    patientImage: { type: String },
    rating: { type: Number, min: 1, max: 5, default: 5 },
    quote: { type: String, required: true },
    isPublished: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true, collection: "testimonials" }
);

export type TestimonialDoc = InferSchemaType<typeof TestimonialSchema>;

export const Testimonial = models.Testimonial || model("Testimonial", TestimonialSchema);
