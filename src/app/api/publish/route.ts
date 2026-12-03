import { NextResponse } from "next/server";
import { z } from "zod";
import {
  createPublishedSite,
  getProject,
  getPublishedBySlug,
  listPublished,
  unpublishSite,
  DEMO_USER_ID,
} from "@/lib/demo/storage";

const publishSchema = z.object({
  projectId: z.string().min(1),
});

const slugSchema = z.string().min(3).max(60).regex(/^[a-z0-9-]+$/, {
  message: "Slug must contain only lowercase letters, numbers, and hyphens",
});

export async function POST(request: Request) {
  const demoMode = process.env.DEMO_MODE === "true";
  const userId = DEMO_USER_ID;

  const body = await request.json().catch(() => ({}));
  const parsed = publishSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Project ID is required" }, { status: 400 });
  }

  const project = getProject(parsed.data.projectId, userId);
  if (!project) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 });
  }

  if (demoMode) {
    // Generate a slug from project name, ensure unique
    const baseSlug = project.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "");
    let slug = baseSlug || "site";
    let counter = 1;
    while (getPublishedBySlug(slug)) {
      slug = `${baseSlug}-${counter++}`;
    }
    const site = createPublishedSite({
      project_id: project.id,
      user_id: userId,
      slug,
    });
    return NextResponse.json({ slug: site.slug, url: `/s/${site.slug}`, demo: true });
  }

  const supabase = await require("@/lib/supabase/server").createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "Database not configured" }, { status: 500 });
  }

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const { data: proj } = await supabase
    .from("projects")
    .select("*")
    .eq("id", parsed.data.projectId)
    .eq("user_id", user.id)
    .single();

  if (!proj) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 });
  }

  const baseSlug = proj.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  let slug = baseSlug || "site";
  let counter = 1;
  while (await getPublishedBySlugReal(slug, supabase)) {
    slug = `${baseSlug}-${counter++}`;
  }

  const { data: site, error } = await supabase
    .from("published_sites")
    .insert({ project_id: proj.id, user_id: user.id, slug, published: true })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ slug: site.slug, url: `/s/${site.slug}`, demo: false });
}

async function getPublishedBySlugReal(slug: string, supabase: any) {
  const { data } = await supabase
    .from("published_sites")
    .select("id")
    .eq("slug", slug)
    .single();
  return data;
}

export async function GET() {
  const demoMode = process.env.DEMO_MODE === "true";
  const userId = DEMO_USER_ID;

  if (demoMode) {
    const sites = listPublished(userId);
    return NextResponse.json({ sites, demo: true });
  }

  const supabase = await require("@/lib/supabase/server").createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "Database not configured" }, { status: 500 });
  }

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const { data } = await supabase
    .from("published_sites")
    .select("*, projects(name)")
    .eq("user_id", user.id);

  return NextResponse.json({ sites: data || [], demo: false });
}

export async function DELETE(request: Request) {
  const demoMode = process.env.DEMO_MODE === "true";
  const userId = DEMO_USER_ID;
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug");

  if (!slug) {
    return NextResponse.json({ error: "Slug is required" }, { status: 400 });
  }

  if (demoMode) {
    const ok = unpublishSite(slug, userId);
    if (!ok) {
      return NextResponse.json({ error: "Published site not found" }, { status: 404 });
    }
    return NextResponse.json({ ok: true, demo: true });
  }

  const supabase = await require("@/lib/supabase/server").createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "Database not configured" }, { status: 500 });
  }

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const { error } = await supabase
    .from("published_sites")
    .delete()
    .eq("slug", slug)
    .eq("user_id", user.id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true, demo: false });
}
