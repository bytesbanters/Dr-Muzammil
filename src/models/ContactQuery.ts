import { Schema, model, models, type InferSchemaType } from "mongoose";

const ContactQuerySchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, lowercase: true },
    phone: { type: String },
    subject: { type: String },
    message: { type: String, required: true },
    userId: { type: Schema.Types.ObjectId, ref: "User" },
    status: { type: String, enum: ["new", "read", "resolved"], default: "new" },
  },
  { timestamps: true, collection: "contactqueries" }
);

ContactQuerySchema.index({ status: 1, createdAt: -1 });

export type ContactQueryDoc = InferSchemaType<typeof ContactQuerySchema>;

export const ContactQuery = models.ContactQuery || model("ContactQuery", ContactQuerySchema);
