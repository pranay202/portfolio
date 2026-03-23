import { nvidia } from "@/lib/ai/nvidia";
import { streamText } from "ai";
import { getRelevantContext } from "@/lib/ai/vectorSearch";
import dbConnect from "@/lib/db";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    console.log("MESSAGES RECEIVED:", JSON.stringify(messages, null, 2));
    const lastRawMessage = messages[messages.length - 1];
    
    // Handle both 'content' (legacy) and 'parts' (v6)
    const lastMessage = lastRawMessage.content || 
      (lastRawMessage.parts?.filter((p: any) => p.type === "text").map((p: any) => p.text).join("") || "");

    console.log("LAST MESSAGE EXTRACTED:", lastMessage);

    await dbConnect();

    // 1. Get relevant context from RAG
    const contextChunks = await getRelevantContext(lastMessage);
    const contextText = contextChunks
      .map((c: any) => `Source: ${c.source}\nContent: ${c.content}`)
      .join("\n\n");

    // 2. Construct System Prompt
    const systemPrompt = `
      You are Pranay Kharabe's Portfolio Assistant. 
      Your goal is to answer questions about Pranay, his projects, and services.
      Use the following retrieved context to answer the user's question accurately.
      If the information is not in the context, politely inform the user that you don't have that information and suggest they contact Pranay directly.
      Be professional, helpful, and concise.

      Context:
      ${contextText}
    `;

    // 3. Call AI SDK with NVIDIA NIM
    const result = await streamText({
      model: nvidia(process.env.NVIDIA_MODEL || "openai/gpt-oss-20b"),
      system: systemPrompt,
      messages,
    });

    return result.toTextStreamResponse();
  } catch (err: unknown) {
    const error = err as Error;
    console.error("Chat API Error:", error);
    return new Response(error.message, { status: 500 });
  }
}
