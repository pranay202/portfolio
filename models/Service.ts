import mongoose, { Schema, model, models } from "mongoose";

export interface IService {
  title: string;
  description: string;
  icon: string; // Lucide icon name
  order: number;
}

const ServiceSchema = new Schema<IService>({
  title: { type: String, required: true },
  description: { type: String, required: true },
  icon: { type: String, required: true },
  order: { type: Number, default: 0 },
});

const Service = models.Service || model<IService>("Service", ServiceSchema);

export default Service;
