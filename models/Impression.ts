import mongoose, { Schema, model, models } from "mongoose";

export interface IImpression {
  email?: string;
  ipAddress: string;
  userAgent: string;
  path: string;
  timestamp: Date;
}

const ImpressionSchema = new Schema<IImpression>({
  email: { type: String },
  ipAddress: { type: String, required: true },
  userAgent: { type: String, required: true },
  path: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
});

const Impression = models.Impression || model<IImpression>("Impression", ImpressionSchema);

export default Impression;
