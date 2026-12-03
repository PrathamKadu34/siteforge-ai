import type { WebsiteDefinition } from "@/lib/schemas/website";
import { GeminiProvider } from "@/lib/ai/gemini";
import { MockProvider } from "@/lib/ai/mock";
import { AIProvider, type AIResult, type GenerateOptions } from "@/lib/ai/provider";

let providerInstance: AIProvider | null = null;

/**
 * Resolve the active AI provider.
 * - When DEMO_MODE is true, use the MockProvider (no credentials needed).
 * - Otherwise require GEMINI_API_KEY and use GeminiProvider.
 * Results are cached per serverless invocation.
 */
export function getAIProvider(): AIProvider {
  if (providerInstance) return providerInstance;

  const demoMode = process.env.DEMO_MODE === "true";
  const apiKey = process.env.GEMINI_API_KEY;

  if (demoMode) {
    providerInstance = new MockProvider();
    return providerInstance;
  }

  if (!apiKey) {
    throw new Error(
      "GEMINI_API_KEY is not configured. Set GEMINI_API_KEY or enable DEMO_MODE=true.",
    );
  }

  providerInstance = new GeminiProvider(apiKey);
  return providerInstance;
}

/**
 * Generate a website definition from a natural language prompt.
 */
export async function generateWebsite(
  prompt: string,
  options?: GenerateOptions,
): Promise<AIResult> {
  const provider = getAIProvider();
  return provider.generateWebsite(prompt, options);
}

/**
 * Edit an existing website definition via conversational instruction.
 */
export async function editWebsite(
  current: WebsiteDefinition,
  instruction: string,
  options?: GenerateOptions,
): Promise<AIResult> {
  const provider = getAIProvider();
  return provider.editWebsite(current, instruction, options);
}
