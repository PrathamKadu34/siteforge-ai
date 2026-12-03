import { NextResponse } from "next/server";
import { z } from "zod";
import {
  generateWebsite,
  getAIProvider,
} from "@/lib/ai/generate";
import { DEMO_USER_ID, spendCredits } from "@/lib/demo/storage";

const generateSchema = z.object({
  prompt: z.string().min(3).max(2000),
});

export async function POST(request: Request) {
  const demoMode = process.env.DEMO_MODE === "true";
  const userId = DEMO_USER_ID;

  const body = await request.json().catch(() => ({}));
  const parsed = generateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
  }

  // Rate limit / credit check: 1 credit per generation
  if (demoMode) {
    const result = spendCredits(userId, 1);
    if (!result.ok) {
      return NextResponse.json({ error: "Insufficient credits" }, { status: 402 });
    }
  }

  try {
    const result = await generateWebsite(parsed.data.prompt, {
      demo: demoMode,
    });

    // Persist project server-side (demo or real)
    let project: any = null;
    if (demoMode) {
      const { createProject } = require("@/lib/demo/storage");
      project = createProject({
        user_id: userId,
        name: result.definition.name,
        website_schema: JSON.stringify(result.definition),
      });
    } else {
      const supabase = await require("@/lib/supabase/server").createServerSupabaseClient();
      if (!supabase) {
        return NextResponse.json({ error: "Database not configured" }, { status: 500 });
      }
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
      }
      const { data } = await supabase
        .from("projects")
        .insert({
          user_id: user.id,
          name: result.definition.name,
          website_schema: JSON.stringify(result.definition),
          status: "draft",
        })
        .select()
        .single();
      project = data;
    }

    return NextResponse.json({
      definition: result.definition,
      project,
      demo: result.demo,
      model: result.model,
      creditsRemaining: demoMode ? undefined : undefined,
    });
  } catch (err: any) {
    const retryable = err.retryable !== false;
    return NextResponse.json(
      { error: err.message || "Generation failed", retryable },
      { status: err.status || 500 },
    );
  }
}
