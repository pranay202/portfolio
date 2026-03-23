import Knowledge, { IKnowledge } from "@/models/Knowledge";
import { generateEmbedding } from "./openai";

export async function getRelevantContext(query: string, limit: number = 5): Promise<IKnowledge[]> {
  console.log("Vector Search Query:", query);
  const embedding = await generateEmbedding(query);
  console.log("Generated Embedding (first 5 values):", embedding.slice(0, 5));

  // Perform vector search using MongoDB Atlas Search
  // Ensure you have created a Vector Search Index named 'vector_index' on 'knowledges' collection
  const results = await Knowledge.aggregate([
    {
      $vectorSearch: {
        index: "vector_index",
        path: "embedding",
        queryVector: embedding,
        numCandidates: 100,
        limit: limit,
      },
    },
    {
      $project: {
        _id: 0,
        content: 1,
        source: 1,
        score: { $meta: "vectorSearchScore" },
      },
    },
  ]);

  return results as IKnowledge[];
}
