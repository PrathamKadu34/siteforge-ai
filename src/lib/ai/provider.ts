import type { WebsiteDefinition } from "@/lib/schemas/website";

export interface GenerateOptions {
  demo?: boolean;
  language?: string;
}

export interface AIResult {
  definition: WebsiteDefinition;
  demo: boolean;
  model?: string;
  tokensUsed?: number;
}

export abstract class AIProvider {
  abstract name: string;
  abstract generateWebsite(prompt: string, options?: GenerateOptions): Promise<AIResult>;
  abstract editWebsite(
    current: WebsiteDefinition,
    instruction: string,
    options?: GenerateOptions,
  ): Promise<AIResult>;
}

export class AIProviderError extends Error {
  constructor(message: string, public readonly retryable: boolean = true) {
    super(message);
    this.name = "AIProviderError";
  }
}
