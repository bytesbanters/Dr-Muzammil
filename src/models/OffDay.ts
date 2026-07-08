import { Schema, model, models, type InferSchemaType } from "mongoose";

const OffDaySchema = new Schema(
  {
    date: { type: String, required: true, unique: true }, // "YYYY-MM-DD"
    reason: { type: String },
  },
  { timestamps: true, collection: "offdays" }
);

export type OffDayDoc = InferSchemaType<typeof OffDaySchema>;

export const OffDay = models.OffDay || model("OffDay", OffDaySchema);
