import { GoogleGenerativeAI } from "@google/generative-ai";
import { validateWebsiteDefinition, type WebsiteDefinition } from "@/lib/schemas/website";
import { AIProvider, type AIResult, type GenerateOptions, AIProviderError } from "@/lib/ai/provider";

const SYSTEM_PROMPT = `You are SiteForge AI, an expert website architect. Your job is to convert a natural-language description into a complete, valid JSON website definition that conforms to a strict schema.

You must output ONLY valid JSON. No markdown fences, no commentary, no explanations.

Schema rules:
1. "id": a UUID v4 string (generate a random one).
2. "name": website name, 1-120 chars.
3. "description": optional business description, max 600 chars.
4. "theme": { mode: "light"|"dark", primary, secondary, accent, background, surface, text, textMood } where each color is a hex string like "#0ea5e9".
5. "typography": { fontFamily: "inter"|"playfair"|"montserrat"|"roboto"|"lora"|"system", headingScale: 0.5-2, bodyScale: 0.5-2 }.
6. "navigation": { links: [{ label, href }] }, max 12 links.
7. "sections": array of section objects, min 1, max 25. Each section must have: id, type, enabled (bool), order (int 0-1000), padding ("none"|"small"|"medium"|"large"|"xlarge"), background ("none"|"primary"|"secondary"|"dark"|"light"|"accent"), alignment ("left"|"center"|"right"), heading (optional), subheading (optional).
   ALLOWED section types: navbar, hero, about, services, features, products, pricing, testimonials, gallery, team, statistics, faq, contact, cta, footer.
   Each section type has specific required fields (see examples below). Do not invent fields outside the allowlist for that type.
8. "footer": a footer section object.
9. "seo": { title, description } optional.
10. "version": integer >= 0.
11. "updatedAt": ISO datetime string.

Section type field allowlists:
- navbar: { logo?: {text, url}, links: [{label, href}] max 12, cta?: {label, href} }
- hero: { heading (required), subheading, badge?, cta?: {label, href}, image?: {src, alt} }
- about: { heading?, subheading?, body?, image?, features?: [{title, desc}] max 6 }
- services: { heading?, subheading?, services: [{title, desc, price?, icon?}] max 8 }
- features: { heading?, subheading?, features: [{title, desc, icon?}] max 8 }
- products: { heading?, subheading?, products: [{title, desc, price?, image?}] max 8 }
- pricing: { heading?, subheading?, plans: [{name, price, description?, features: string[] max 10, popular?: bool, cta?: {label, href}}] max 4 }
- testimonials: { heading?, subheading?, testimonials: [{name, role?, rating:1-5, text, avatar?}] max 6 }
- gallery: { heading?, subheading?, images: [{src, alt?}] max 12 }
- team: { heading?, subheading?, members: [{name, role, bio?, image?, social?: [{platform, url}] max 4}] max 8 }
- statistics: { heading?, subheading?, stats: [{label, value, prefix?, suffix?}] max 8 }
- faq: { heading?, subheading?, faqs: [{question, answer}] max 10 }
- contact: { heading?, subheading?, email?, phone?, address?, whatsapp?, socialLinks?: [{platform, url}] max 6 }
- cta: { heading (required), subheading?, cta: {label, href} (required) }
- footer: { heading?, subheading?, links: [{label, href}] max 12, copyright?, socialLinks?: [{platform, url}] max 6 }

Image "src" must be a valid http/https URL (prefer unsplash source URLs). Do not use data URIs.
All text must be plain strings - no HTML, no scripts, no event handlers.

Guidelines:
- Include a navbar as the first section and a footer as the last section.
- Include a hero section near the top.
- Choose colors matching the user's requested palette.
- Keep content professional, concise, and relevant to the business described.
- If the user did not specify colors, choose a cohesive premium palette.
- Output ONLY the JSON object. Nothing else.
`;

export class GeminiProvider extends AIProvider {
  name = "google-gemini";
  private model: string;

  constructor(apiKey: string, model = "gemini-2.0-flash") {
    super();
    if (!apiKey) {
      throw new AIProviderError("GEMINI_API_KEY is not configured", false);
    }
    const genAI = new GoogleGenerativeAI(apiKey);
    this.model = model;
    // Store generative model on instance for use.
    (this as any)._genAI = genAI;
  }

  private get genAI() {
    return (this as any)._genAI as GoogleGenerativeAI;
  }

  private async generateJSON(prompt: string): Promise<any> {
    const model = this.genAI.getGenerativeModel({ model: this.model });
    const result = await model.generateContent([
      { text: SYSTEM_PROMPT },
      { text: `User request: ${prompt}` },
    ]);
    const text = result.response.text();
    return this.extractJSON(text);
  }

  private extractJSON(text: string): any {
    let cleaned = text.trim();
    // Strip markdown code fences if present.
    cleaned = cleaned.replace(/^```json\s*/i, "").replace(/^```\s*/i, "").replace(/\s*```$/, "").trim();
    // Find the first { and last } to isolate the JSON object.
    const start = cleaned.indexOf("{");
    const end = cleaned.lastIndexOf("}");
    if (start === -1 || end === -1 || end <= start) {
      throw new AIProviderError("Model did not return a JSON object", true);
    }
    const json = cleaned.slice(start, end + 1);
    try {
      return JSON.parse(json);
    } catch (err) {
      throw new AIProviderError("Model returned invalid JSON", true);
    }
  }

  async generateWebsite(prompt: string, options?: GenerateOptions): Promise<AIResult> {
    if (!prompt || prompt.trim().length < 3) {
      throw new AIProviderError("Prompt is too short", false);
    }
    if (prompt.length > 2000) {
      throw new AIProviderError("Prompt is too long (max 2000 characters)", false);
    }

    const raw = await this.generateJSON(prompt);
    const definition = validateWebsiteDefinition(raw); // throws if invalid
    return {
      definition,
      demo: false,
      model: this.model,
    };
  }

  async editWebsite(
    current: WebsiteDefinition,
    instruction: string,
    options?: GenerateOptions,
  ): Promise<AIResult> {
    const editPrompt = `You are editing an existing website definition. The user wants: "${instruction}".

Current website definition (JSON):
${JSON.stringify(current, null, 2)}

Instructions:
- Return ONLY valid JSON matching the same schema.
- Make minimal, targeted changes to fulfill the instruction.
- PRESERVE all existing content unless explicitly asked to replace it.
- Do not regenerate the entire site unnecessarily.
- Keep all IDs stable where possible; only add new section IDs for newly added sections.
- Output ONLY the JSON object. No markdown fences, no commentary.`;

    const raw = await this.generateJSON(editPrompt);
    const definition = validateWebsiteDefinition(raw);
    return {
      definition,
      demo: false,
      model: this.model,
    };
  }
}
