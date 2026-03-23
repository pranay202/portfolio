import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Knowledge from "@/models/Knowledge";
import { generateEmbedding } from "@/lib/ai/openai";

export async function POST(req: Request) {
  try {
    const { content, source } = await req.json();

    if (!content || !source) {
      return NextResponse.json({ error: "Missing content or source" }, { status: 400 });
    }

    await dbConnect();

    // 1. Generate Embedding
    const embedding = await generateEmbedding(content);

    // 2. Save Knowledge Chunk
    const knowledge = await Knowledge.create({
      content,
      source,
      embedding,
    });

    return NextResponse.json({ success: true, id: knowledge._id });
  } catch (err: unknown) {
    const error = err as Error;
    console.error("Knowledge upload error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
