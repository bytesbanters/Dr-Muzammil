import { Schema, model, models, type InferSchemaType } from "mongoose";

const AdminEmailSchema = new Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true },
    addedBy: { type: String, default: "system" },
  },
  { timestamps: true, collection: "admins" }
);

export type AdminEmailDoc = InferSchemaType<typeof AdminEmailSchema>;

export const AdminEmail = models.AdminEmail || model("AdminEmail", AdminEmailSchema);
