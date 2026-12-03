/**
 * In-memory demo storage used when Supabase credentials are unavailable.
 * Data persists only for the lifetime of the server process.
 *
 * Next.js bundles each route independently, so module-level Maps are NOT
 * shared across routes. We attach the store to `globalThis` so every route
 * and page reads the same data within a single server process.
 */

export interface DemoProject {
  id: string;
  user_id: string;
  name: string;
  description: string | null;
  website_schema: string;
  status: "draft" | "published" | "archived";
  created_at: string;
  updated_at: string;
}

interface DemoStore {
  projects: Map<string, DemoProject>;
  publishedSites: Map<
    string,
    {
      id: string;
      project_id: string;
      user_id: string;
      slug: string;
      published: boolean;
      created_at: string;
    }
  >;
  credits: Map<string, { credits: number }>;
}

const g = globalThis as unknown as { __siteforge_demo_store?: DemoStore };

if (!g.__siteforge_demo_store) {
  g.__siteforge_demo_store = {
    projects: new Map(),
    publishedSites: new Map(),
    credits: new Map(),
  };
}

const store = g.__siteforge_demo_store;
const projects = store.projects;
const publishedSites = store.publishedSites;
const creditsMap = store.credits;

const DEMO_USER_ID = "demo-user-1";

export function getDemoUser() {
  return {
    id: DEMO_USER_ID,
    email: "demo@example.com",
    full_name: "Demo User",
    avatar_url: null,
    created_at: new Date().toISOString(),
  };
}

export function listProjects(userId: string): DemoProject[] {
  return Array.from(projects.values()).filter((p) => p.user_id === userId);
}

export function getProject(id: string, userId: string): DemoProject | null {
  const p = projects.get(id);
  if (!p || p.user_id !== userId) return null;
  return p;
}

export function createProject(input: {
  user_id: string;
  name: string;
  website_schema: string;
}): DemoProject {
  const id = `demo-${crypto.randomUUID()}`;
  const now = new Date().toISOString();
  const project: DemoProject = {
    id,
    user_id: input.user_id,
    name: input.name,
    description: null,
    website_schema: input.website_schema,
    status: "draft",
    created_at: now,
    updated_at: now,
  };
  projects.set(id, project);
  return project;
}

export function updateProject(
  id: string,
  userId: string,
  updates: Partial<Pick<DemoProject, "name" | "website_schema" | "status">>,
): DemoProject | null {
  const p = projects.get(id);
  if (!p || p.user_id !== userId) return null;
  const updated: DemoProject = {
    ...p,
    ...updates,
    updated_at: new Date().toISOString(),
  };
  projects.set(id, updated);
  return updated;
}

export function deleteProject(id: string, userId: string): boolean {
  if (!projects.has(id)) return false;
  const p = projects.get(id)!;
  if (p.user_id !== userId) return false;
  projects.delete(id);
  publishedSites.forEach((site, slug) => {
    if (site.project_id === id) publishedSites.delete(slug);
  });
  return true;
}

export function getCredits(userId: string): number {
  const c = creditsMap.get(userId);
  return c ? c.credits : 100;
}

export function spendCredits(userId: string, amount: number): { ok: boolean; credits: number } {
  const current = getCredits(userId);
  if (current < amount) return { ok: false, credits: current };
  const next = current - amount;
  creditsMap.set(userId, { credits: next });
  return { ok: true, credits: next };
}

export function addCredits(userId: string, amount: number): { credits: number } {
  const current = getCredits(userId);
  const next = current + amount;
  creditsMap.set(userId, { credits: next });
  return { credits: next };
}

export function listPublished(userId: string) {
  return Array.from(publishedSites.values()).filter((s) => s.user_id === userId);
}

export function getPublishedBySlug(slug: string) {
  return publishedSites.get(slug) || null;
}

export function createPublishedSite(input: {
  project_id: string;
  user_id: string;
  slug: string;
}) {
  const id = `pub-${crypto.randomUUID()}`;
  const site = {
    id,
    project_id: input.project_id,
    user_id: input.user_id,
    slug: input.slug,
    published: true,
    created_at: new Date().toISOString(),
  };
  publishedSites.set(input.slug, site);
  return site;
}

export function unpublishSite(slug: string, userId: string): boolean {
  const site = publishedSites.get(slug);
  if (!site || site.user_id !== userId) return false;
  site.published = false;
  return true;
}

export { DEMO_USER_ID };
