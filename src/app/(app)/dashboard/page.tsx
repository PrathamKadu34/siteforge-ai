"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap, Monitor, Code, Trash2, Clock, RefreshCw } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils/cn";

interface ProjectCardProps {
  id: string;
  name: string;
  description: string | null;
  updatedAt: string;
  status: string;
  demo?: boolean;
  onOpen: () => void;
  onDelete: (id: string) => void;
}

const ProjectCard = React.forwardRef<HTMLDivElement, ProjectCardProps>(
  ({ id, name, description, updatedAt, status, demo, onOpen, onDelete, ...props }, ref) => (
    <Card
      ref={ref}
      className="premium-card group p-6 hover:shadow-lg transition-shadow"
      {...props}
    >
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{name}</CardTitle>
        {demo && (
          <span className="text-[10px] px-2 py-0.5 rounded-full border border-current/50 text-current/50 uppercase tracking-wider">
            Demo
          </span>
        )}
      </CardHeader>
      <CardDescription className="text-sm text-muted-foreground line-clamp-2">{description || "No description"}</CardDescription>
      <CardFooter>
        <div className="flex items-center justify-between pt-4">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Clock className="h-3 w-3" />
            <span>{new Date(updatedAt).toLocaleDateString()}</span>
          </div>
          <div className="flex gap-2">
            <Button size="sm" asChild onClick={(e) => { e.preventDefault(); onOpen(); }}>
              <Link href={`/editor/${id}`}>
                <Monitor className="h-3 w-3 mr-1" /> Open
              </Link>
            </Button>
            <Button size="sm" variant="outline" onClick={(e) => { e.stopPropagation(); onDelete(id); }}>
              <Trash2 className="h-3 w-3" />
            </Button>
          </div>
        </div>
      </CardFooter>
    </Card>
  ),
);
ProjectCard.displayName = "ProjectCard";

export default function DashboardPage() {
  const { addToast } = useToast();
  const [projects, setProjects] = React.useState<Array<{
    id: string;
    name: string;
    description: string | null;
    updatedAt: string;
    status: string;
    demo?: boolean;
  }>>([
    { id: "demo-1", name: "Mumbai Spice Restaurant", description: "Authentic Indian cuisine in Mumbai", updatedAt: new Date().toISOString(), status: "published", demo: true },
    { id: "demo-2", name: "Iron Peak Gym", description: "Premium fitness gym with expert trainers", updatedAt: new Date(Date.now() - 86400000).toISOString(), status: "draft", demo: true },
  ]);
  const [loading, setLoading] = React.useState(false);

  const demoMode = typeof process !== "undefined" && process.env.NEXT_PUBLIC_DEMO_MODE === "true";

  React.useEffect(() => {
    if (!demoMode) {
      loadProjects();
    }
  }, [demoMode]);

  async function loadProjects() {
    setLoading(true);
    try {
      const res = await fetch("/api/projects");
      if (!res.ok) throw new Error("Failed to load projects");
      const data = await res.json();
      setProjects(data.projects || []);
    } catch (err: any) {
      addToast({ title: "Failed to load projects", description: err.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: string) {
    if (!window.confirm("Delete this project? This cannot be undone.")) return;
    setLoading(true);
    try {
      if (demoMode) {
        setProjects(projects.filter((p) => p.id !== id));
        addToast({ title: "Deleted", variant: "success" });
        return;
      }
      const res = await fetch(`/api/projects/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      setProjects(projects.filter((p) => p.id !== id));
      addToast({ title: "Deleted", variant: "success" });
    } catch (err: any) {
      addToast({ title: "Delete failed", description: err.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  }

  const canCreate = demoMode || projects.length < 10;

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold">Dashboard</h1>
          <p className="text-muted-foreground">Manage your websites and projects.</p>
        </div>
        <div className="flex gap-3">
          <Button
            onClick={() => {}}
            disabled={!canCreate}
            asChild
          >
            <Link href="/new">
              <Zap className="h-4 w-4 mr-2" /> New project
            </Link>
          </Button>
          <Button size="sm" variant="outline" onClick={loadProjects}>
            <RefreshCw className="h-3 w-3 mr-1" /> Refresh
          </Button>
        </div>
      </div>

      {demoMode && (
        <Card className="p-4">
          <CardHeader>
            <CardTitle className="text-sm">Demo mode</CardTitle>
            <CardDescription>
              Running in demo mode without Supabase or Gemini. Projects are stored in memory and reset on refresh.
            </CardDescription>
          </CardHeader>
        </Card>
      )}

      <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
        {projects.length === 0 ? (
          <div className="col-span-full flex flex-col items-center justify-center py-16 text-center">
            <Zap className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No projects yet</h3>
            <p className="text-muted-foreground mb-6">Create your first AI-powered website.</p>
            <Button asChild>
              <Link href="/new">Create project</Link>
            </Button>
          </div>
        ) : (
          projects.map((p) => (
            <ProjectCard key={p.id} {...p} onOpen={() => {}} onDelete={handleDelete} />
          ))
        )}
      </div>
    </div>
  );
}
