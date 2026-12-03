import { NextResponse } from "next/server";
import { z } from "zod";
import {
  listProjects,
  createProject,
  getDemoUser,
  DEMO_USER_ID,
} from "@/lib/demo/storage";

const createSchema = z.object({
  name: z.string().min(1).max(120),
  website_schema: z.string(),
});

export async function GET() {
  const demoMode = process.env.DEMO_MODE === "true";
  const userId = DEMO_USER_ID;

  if (demoMode) {
    const projects = listProjects(userId);
    return NextResponse.json({ projects, demo: true });
  }

  const supabase = await require("@/lib/supabase/server").createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "Database not configured" }, { status: 500 });
  }

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("user_id", user.id)
    .order("updated_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ projects: data || [], demo: false });
}

export async function POST(request: Request) {
  const demoMode = process.env.DEMO_MODE === "true";
  const userId = DEMO_USER_ID;

  const body = await request.json().catch(() => ({}));
  const parsed = createSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid project data" }, { status: 400 });
  }

  // Credit check: generation costs 1 credit
  if (demoMode) {
    const { spendCredits } = require("@/lib/demo/storage");
    const result = spendCredits(userId, 1);
    if (!result.ok) {
      return NextResponse.json({ error: "Insufficient credits" }, { status: 402 });
    }
    const project = createProject({
      user_id: userId,
      name: parsed.data.name,
      website_schema: parsed.data.website_schema,
    });
    return NextResponse.json({ project, credits: result.credits, demo: true });
  }

  const supabase = await require("@/lib/supabase/server").createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "Database not configured" }, { status: 500 });
  }

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const { data, error } = await supabase
    .from("projects")
    .insert({
      user_id: user.id,
      name: parsed.data.name,
      website_schema: parsed.data.website_schema,
      status: "draft",
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ project: data, demo: false });
}
