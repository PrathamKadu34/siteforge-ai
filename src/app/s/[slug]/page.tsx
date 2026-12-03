import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { WebsiteRenderer } from "@/components/website/WebsiteRenderer";
import { validateWebsiteDefinition } from "@/lib/schemas/website";
import { getPublishedBySlug, getProject } from "@/lib/demo/storage";
import { createAdminSupabaseClient } from "@/lib/supabase/server";

// Published sites are rendered on-demand since slugs are created at runtime.
export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return [];
}

async function loadDefinition(slug: string): Promise<any | null> {
  const demoMode = process.env.DEMO_MODE === "true";

  if (demoMode) {
    const site = getPublishedBySlug(slug);
    if (!site || !site.published) return null;
    const project = getProject(site.project_id, site.user_id);
    if (!project) return null;
    try {
      return validateWebsiteDefinition(JSON.parse(project.website_schema));
    } catch {
      return null;
    }
  }

  // Production: read through the service-role client so anonymous visitors
  // can view a published site without being the owner. Only public, published
  // rows are selected; publishing remains owner-only in the API/proxy.
  const admin = createAdminSupabaseClient();
  if (!admin) {
    return null;
  }

  const { data: site } = await admin
    .from("published_sites")
    .select("project_id")
    .eq("slug", slug)
    .eq("published", true)
    .single();

  if (!site) return null;

  const { data: project } = await admin
    .from("projects")
    .select("website_schema")
    .eq("id", site.project_id)
    .single();

  if (!project) return null;

  try {
    const parsed =
      typeof project.website_schema === "string"
        ? JSON.parse(project.website_schema)
        : project.website_schema;
    return validateWebsiteDefinition(parsed);
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const definition = await loadDefinition(slug);
  return {
    title: definition?.seo?.title || definition?.name || "SiteForge AI",
    description: definition?.seo?.description || definition?.description,
  };
}

export default async function PublishedSitePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const definition = await loadDefinition(slug);

  if (!definition) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background">
      <WebsiteRenderer definition={definition} className="min-h-screen" />
    </div>
  );
}
