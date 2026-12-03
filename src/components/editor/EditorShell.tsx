"use client";

import * as React from "react";
import { useToast } from "@/components/ui/toast";
import {
  AIChat,
  CenterPreview,
  DeviceToggle,
  SectionList,
  RightPanel,
  TopToolbar,
} from "@/components/editor";
import { cn } from "@/lib/utils/cn";
import type { WebsiteDefinition, Section, SectionType } from "@/lib/schemas/website";
import type { Device } from "@/types";

interface EditorShellProps {
  project: {
    id: string;
    name: string;
    website_schema: string;
    status: string;
    demo?: boolean;
  };
  plan: { id: string; credits: number; export: boolean; branding: boolean };
  className?: string;
}

const EMPTY_DEFINITION: WebsiteDefinition = {
  id: "",
  name: "New Site",
  description: "",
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
    id: "",
    type: "footer",
    enabled: true,
    order: 999,
    padding: "large",
    background: "dark",
    alignment: "center",
    heading: "SiteForge AI",
    links: [],
    copyright: "© 2026 SiteForge AI",
  },
  version: 1,
};

function defaultSection(type: SectionType): Section {
  const base = {
    id: crypto.randomUUID(),
    type,
    enabled: true,
    order: Date.now(),
    padding: "medium",
    background: "none",
    alignment: "center",
  } as const;

  switch (type) {
    case "hero":
      return {
        ...base,
        heading: "New Hero Section",
        subheading: "Tell your story here.",
        cta: { label: "Learn More", href: "#" },
      } as Section;
    case "about":
      return {
        ...base,
        heading: "About Us",
        subheading: "Who we are",
        body: "We build great things.",
        features: [],
      } as Section;
    case "services":
      return {
        ...base,
        heading: "Our Services",
        subheading: "What we offer",
        services: [{ title: "Service 1", desc: "Description", icon: "★" }],
      } as Section;
    case "features":
      return {
        ...base,
        heading: "Features",
        subheading: "Key features",
        features: [{ title: "Feature 1", desc: "Description", icon: "★" }],
      } as Section;
    case "products":
      return {
        ...base,
        heading: "Products",
        subheading: "Our products",
        products: [{ title: "Product 1", desc: "Description", price: "$0" }],
      } as Section;
    case "pricing":
      return {
        ...base,
        heading: "Pricing",
        subheading: "Simple plans",
        plans: [
          {
            name: "Starter",
            price: "$0",
            description: "",
            features: [],
            popular: false,
            cta: { label: "Choose", href: "#" },
          },
        ],
      } as Section;
    case "testimonials":
      return {
        ...base,
        heading: "Testimonials",
        subheading: "What people say",
        testimonials: [{ name: "Client", role: "", rating: 5, text: "Great service!" }],
      } as Section;
    case "gallery":
      return { ...base, heading: "Gallery", subheading: "Our work", images: [] } as Section;
    case "team":
      return {
        ...base,
        heading: "Team",
        subheading: "Meet the team",
        members: [{ name: "Person", role: "", bio: "", social: [] }],
      } as Section;
    case "statistics":
      return {
        ...base,
        heading: "Stats",
        subheading: "By the numbers",
        stats: [{ label: "Customers", value: "0" }],
      } as Section;
    case "faq":
      return {
        ...base,
        heading: "FAQ",
        subheading: "Questions",
        faqs: [{ question: "Q?", answer: "A." }],
      } as Section;
    case "contact":
      return {
        ...base,
        heading: "Contact",
        subheading: "Get in touch",
        email: "",
        phone: "",
        address: "",
        whatsapp: "",
      } as Section;
    case "cta":
      return {
        ...base,
        heading: "Get Started",
        subheading: "Join us today",
        cta: { label: "Join", href: "#" },
      } as Section;
    case "footer":
    case "navbar":
    default:
      return { ...base } as Section;
  }
}

export const EditorShell = React.forwardRef<HTMLDivElement, EditorShellProps>(
  ({ project, plan, className, ...props }, ref) => {
    const { addToast } = useToast();
    const [definition, setDefinition] = React.useState<WebsiteDefinition>(() => {
      try {
        return JSON.parse(project.website_schema || "{}") as WebsiteDefinition;
      } catch {
        return EMPTY_DEFINITION;
      }
    });
    const [device, setDevice] = React.useState<Device>("desktop");
    const [isSaving, setIsSaving] = React.useState(false);
    const [saveStatus, setSaveStatus] = React.useState<"saved" | "saving" | "error">("saved");
    const [isPublishing, setIsPublishing] = React.useState(false);
    const [projectName, setProjectName] = React.useState(project.name);

    const canPublish = true;
    const canExport = plan.export;

    const saveTimeout = React.useRef<ReturnType<typeof setTimeout> | null>(null);

    const save = React.useCallback(async () => {
      if (saveTimeout.current) clearTimeout(saveTimeout.current);
      setIsSaving(true);
      setSaveStatus("saving");
      try {
        const res = await fetch(`/api/projects/${project.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: projectName,
            website_schema: JSON.stringify(definition),
          }),
        });
        if (!res.ok) throw new Error("Save failed");
        setSaveStatus("saved");
        addToast({ title: "Saved", description: "Your project has been saved.", variant: "success" });
      } catch (err) {
        setSaveStatus("error");
        addToast({ title: "Save failed", description: "Could not save your project.", variant: "destructive" });
      } finally {
        setIsSaving(false);
      }
    }, [project.id, projectName, definition, addToast]);

    const debouncedSave = React.useCallback(() => {
      if (saveTimeout.current) clearTimeout(saveTimeout.current);
      saveTimeout.current = setTimeout(save, 1500);
    }, [save]);

    React.useEffect(() => {
      debouncedSave();
    }, [definition, projectName, debouncedSave]);

    const handlePublish = async () => {
      setIsPublishing(true);
      try {
        const res = await fetch("/api/publish", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ projectId: project.id }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Publish failed");
        addToast({ title: "Published", description: `Live at /s/${data.slug}`, variant: "success" });
      } catch (err: any) {
        addToast({ title: "Publish failed", description: err.message || "Could not publish.", variant: "destructive" });
      } finally {
        setIsPublishing(false);
      }
    };

    const handleExport = async () => {
      try {
        const res = await fetch(`/api/export/${project.id}`);
        if (!res.ok) throw new Error("Export failed");
        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${project.name.replace(/\s+/g, "_")}_siteforge_export.zip`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        addToast({ title: "Export ready", description: "Your website source has been downloaded.", variant: "success" });
      } catch (err: any) {
        addToast({ title: "Export failed", description: err.message || "Could not export.", variant: "destructive" });
      }
    };

    const updateDefinition = React.useCallback((next: WebsiteDefinition) => {
      setDefinition(next);
    }, []);

    const onUpdateSection = React.useCallback((id: string, patch: Partial<Section>) => {
      setDefinition((d: WebsiteDefinition) =>
        ({
          ...d,
          sections: d.sections.map((s) => (s.id === id ? { ...s, ...patch } : s)) as Section[],
          version: (d.version || 1) + 1,
        } as WebsiteDefinition),
      );
    }, []);

    const onRemoveSection = React.useCallback((id: string) => {
      setDefinition((d: WebsiteDefinition) =>
        ({
          ...d,
          sections: d.sections.filter((s) => s.id !== id) as Section[],
          version: (d.version || 1) + 1,
        } as WebsiteDefinition),
      );
    }, []);

    const onReorder = React.useCallback((from: number, to: number) => {
      setDefinition((d: WebsiteDefinition) => {
        const sections = [...d.sections] as Section[];
        const [removed] = sections.splice(from, 1);
        sections.splice(to, 0, removed);
        sections.forEach((s, i) => {
          s.order = i;
        });
        return { ...d, sections, version: (d.version || 1) + 1 } as WebsiteDefinition;
      });
    }, []);

    const onAddSection = React.useCallback((type: string) => {
      setDefinition((d: WebsiteDefinition) => {
        const section = defaultSection(type as SectionType);
        return {
          ...d,
          sections: [...d.sections, section] as Section[],
          version: (d.version || 1) + 1,
        } as WebsiteDefinition;
      });
    }, []);

    const onThemeChange = React.useCallback((patch: any) => {
      setDefinition((d) => ({ ...d, theme: { ...d.theme, ...patch }, version: (d.version || 1) + 1 }));
    }, []);

    const onTypographyChange = React.useCallback((patch: any) => {
      setDefinition((d) => ({ ...d, typography: { ...d.typography, ...patch }, version: (d.version || 1) + 1 }));
    }, []);

    return (
      <div
        ref={ref}
        className={cn("flex flex-col h-full", className)}
        {...props}
      >
        <TopToolbar
          projectName={projectName}
          onRename={setProjectName}
          isSaving={isSaving}
          isPublishing={isPublishing}
          canPublish={canPublish}
          canExport={canExport}
          onSave={save}
          onPublish={handlePublish}
          onExport={handleExport}
          onPreview={() => {}}
          demo={project.demo}
        />

        <div className="flex flex-1 min-h-0 overflow-hidden">
          {/* Left panel */}
          <div className="hidden lg:flex lg:w-1/4 flex-col border-r border-input">
            <AIChat
              definition={definition}
              onDefinitionChange={updateDefinition}
              isGenerating={isSaving}
              onGenerate={() => {}}
            />
            <SectionList
              sections={definition.sections}
              onUpdateSection={onUpdateSection}
              onRemoveSection={onRemoveSection}
              onReorder={onReorder}
              onAddSection={onAddSection}
            />
          </div>

          {/* Center preview */}
          <div className="flex-1 flex flex-col min-w-0 bg-surface relative">
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,var(--brand)/10,transparent)]" />
            <div className="flex items-center gap-4 px-6 py-3 border-b border-input bg-surface/50 shrink-0">
              <span className="text-xs font-medium text-muted-foreground">Device preview</span>
              <DeviceToggle device={device} onChange={setDevice} />
            </div>
            <div className="flex-1 overflow-y-auto p-6">
              <CenterPreview definition={definition} device={device} />
            </div>
          </div>

          {/* Right panel */}
          <div className="hidden lg:w-1/4 flex-col border-l border-input">
            <RightPanel
              theme={definition.theme}
              typography={definition.typography}
              onThemeChange={onThemeChange}
              onTypographyChange={onTypographyChange}
            />
          </div>
        </div>
      </div>
    );
  },
);
EditorShell.displayName = "EditorShell";
