"use client";

import * as React from "react";
import { useToast } from "@/components/ui/toast";
import { EditorShell } from "@/components/editor/EditorShell";
import { Skeleton } from "@/components/ui/skeleton";

export default function EditorPage({
  params,
}: {
  params: { projectId: string };
}) {
  const { addToast } = useToast();
  const [project, setProject] = React.useState<{
    id: string;
    name: string;
    website_schema: string;
    status: string;
    demo?: boolean;
  } | null>(null);
  const [plan, setPlan] = React.useState<{
    id: string;
    credits: number;
    export: boolean;
    branding: boolean;
  }>({ id: "free", credits: 0, export: false, branding: true });
  const [loading, setLoading] = React.useState(true);

  const demoMode = typeof process !== "undefined" && process.env.NEXT_PUBLIC_DEMO_MODE === "true";

  React.useEffect(() => {
    if (demoMode) {
      // Load demo project from localStorage or create a default
      const stored = localStorage.getItem(`siteforge_project_${params.projectId}`);
      if (stored) {
        setProject(JSON.parse(stored));
      } else {
        setProject({
          id: params.projectId,
          name: "My AI Website",
          website_schema: JSON.stringify({
            id: "demo",
            name: "My AI Website",
            description: "A demo website",
            theme: {
              mode: "dark",
              primary: "#0ea5e9",
              secondary: "#64748b",
              accent: "#f59e0b",
              background: "#0f172a",
              surface: "#1e293b",
              text: "#ffffff",
              textMuted: "#94a3b8",
            },
            typography: { fontFamily: "inter", headingScale: 1, bodyScale: 1 },
            navigation: { links: [] },
            sections: [],
            footer: {
              id: "footer-1",
              type: "footer",
              enabled: true,
              order: 999,
              padding: "large",
              background: "dark",
              alignment: "center",
              heading: "SiteForge AI",
              links: [],
              copyright: "© 2026 SiteForge AI Demo",
            },
            version: 1,
          }),
          status: "draft",
          demo: true,
        });
      }
      setPlan({ id: "free", credits: 100, export: false, branding: true });
      setLoading(false);
      return;
    }

    async function load() {
      try {
        const [projRes, planRes] = await Promise.all([
          fetch(`/api/projects/${params.projectId}`),
          fetch("/api/usage"),
        ]);
        if (!projRes.ok) throw new Error("Project not found");
        const proj = await projRes.json();
        setProject(proj.project);
        const planData = await planRes.json();
        setPlan({ id: "free", credits: planData.credits || 0, export: true, branding: false });
      } catch (err: any) {
        addToast({ title: "Failed to load project", description: err.message, variant: "destructive" });
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [params.projectId, addToast, demoMode]);

  if (loading) {
    return (
      <div className="flex h-screen flex-col bg-surface">
        <div className="flex-1 p-8 flex flex-col gap-4">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-20 w-3/4" />
          <div className="flex-1 grid grid-cols-12 gap-4">
            <div className="lg:col-span-3">
              <Skeleton className="h-32 w-full" />
              <Skeleton className="h-40 w-full mt-4" />
            </div>
            <div className="lg:col-span-6">
              <Skeleton className="h-96 w-full" />
            </div>
            <div className="lg:col-span-3">
              <Skeleton className="h-48 w-full" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="flex h-screen items-center justify-center bg-surface">
        <div className="text-center">
          <h2 className="text-lg font-semibold">Project not found</h2>
          <p className="text-muted-foreground">The project could not be loaded.</p>
        </div>
      </div>
    );
  }

  return (
    <EditorShell
      project={{ ...project, demo: demoMode || project.demo }}
      plan={plan}
    />
  );
}
