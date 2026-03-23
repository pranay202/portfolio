import mongoose, { Schema, model, models } from "mongoose";

export interface IKnowledge {
  content: string;
  source: string; // e.g., 'resume.pdf', 'projects.json'
  embedding: number[]; // Vector for Atlas Search
  metadata?: Record<string, any>;
  createdAt: Date;
}

const KnowledgeSchema = new Schema<IKnowledge>({
  content: { type: String, required: true },
  source: { type: String, required: true },
  embedding: { type: [Number], required: true },
  metadata: { type: Schema.Types.Mixed },
  createdAt: { type: Date, default: Date.now },
});

// Index for vector search (assuming Atlas Search index name is 'vector_index')
// Note: Actual vector search index creation happens in MongoDB Atlas UI or via API
const Knowledge = models.Knowledge || model<IKnowledge>("Knowledge", KnowledgeSchema);

export default Knowledge;
