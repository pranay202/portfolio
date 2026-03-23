import { createOpenAI } from "@ai-sdk/openai";

if (!process.env.NVIDIA_API_KEY) {
  console.warn("NVIDIA_API_KEY is not set in environment variables");
}

export const nvidia = createOpenAI({
  apiKey: process.env.NVIDIA_API_KEY || "dummy-key",
  baseURL: process.env.NVIDIA_BASE_URL || "https://integrate.api.nvidia.com/v1",
});
