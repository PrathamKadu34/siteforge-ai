"use client";

import * as React from "react";
import { Trash2, ArrowUp, ArrowDown, EyeOff, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";
import { type Section } from "@/lib/schemas/website";

interface SectionListProps {
  sections: Section[];
  onUpdateSection: (id: string, patch: Partial<Section>) => void;
  onRemoveSection: (id: string) => void;
  onReorder: (from: number, to: number) => void;
  onAddSection: (type: string) => void;
  className?: string;
}

const typeLabels: Record<string, string> = {
  navbar: "Navbar",
  hero: "Hero",
  about: "About",
  services: "Services",
  features: "Features",
  products: "Products",
  pricing: "Pricing",
  testimonials: "Testimonials",
  gallery: "Gallery",
  team: "Team",
  statistics: "Statistics",
  faq: "FAQ",
  contact: "Contact",
  cta: "Call to Action",
  footer: "Footer",
};

const addableTypes: string[] = ["hero", "about", "services", "features", "products", "pricing", "testimonials", "gallery", "team", "statistics", "faq", "contact", "cta"];

export const SectionList = React.forwardRef<HTMLDivElement, SectionListProps>(
  ({ sections, onUpdateSection, onRemoveSection, onReorder, onAddSection, className, ...props }, ref) => {
    const [moving, setMoving] = React.useState<{ index: number; e: DragEvent } | null>(null);

    const handleDragStart = (e: React.DragEvent, index: number) => {
      setMoving({ index, e: e.nativeEvent });
      const dt = e.nativeEvent.dataTransfer;
      if (dt) {
        dt.setData("text/plain", String(index));
        dt.effectAllowed = "move";
      }
    };

    const handleDragOver = (e: React.DragEvent, index: number) => {
      e.preventDefault();
      const dt = e.nativeEvent.dataTransfer;
      if (dt) dt.dropEffect = "move";
    };

    const handleDrop = (e: React.DragEvent, index: number) => {
      const dt = e.nativeEvent.dataTransfer;
      const from = dt ? Number(dt.getData("text/plain")) : -1;
      if (from === index) return;
      onReorder(from, index);
      setMoving(null);
    };

    const addable = addableTypes.filter((t) => !sections.some((s) => s.type === t));

    return (
      <div
        ref={ref}
        className={cn("flex flex-col h-full", className)}
        {...props}
      >
        <div className="flex items-center justify-between p-4 border-b border-input">
          <h3 className="font-semibold">Sections</h3>
          <Button size="sm" variant="outline" onClick={() => onAddSection("hero")}>
            + Add
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto p-2 space-y-2">
          {sections.map((section, index) => {
            const isMoving = moving?.index === index;
            return (
              <div
                key={section.id}
                draggable
                onDragStart={(e) => handleDragStart(e, index)}
                onDragOver={(e) => handleDragOver(e, index)}
                onDrop={(e) => handleDrop(e, index)}
                className={cn(
                  "group relative flex items-center gap-3 rounded-lg p-2 border transition-colors cursor-grab active:cursor-grabbing",
                  isMoving ? "opacity-50 ring-2 ring-brand" : "border-transparent hover:border-input hover:bg-surface/50",
                )}
              >
                <div className="w-6 h-6 rounded flex items-center justify-center text-xs font-medium text-muted-foreground shrink-0 opacity-0 group-hover:opacity-100">
                  {index + 1}
                </div>
                <span className="text-sm text-muted-foreground truncate flex-1">
                  {typeLabels[section.type] || section.type}
                </span>
                {!section.enabled && (
                  <EyeOff className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100" />
                )}
                <button
                  onClick={() => onUpdateSection(section.id, { enabled: !section.enabled })}
                  className="p-1 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100"
                  title={section.enabled ? "Hide section" : "Show section"}
                >
                  {section.enabled ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
                <button
                  onClick={() => {
                    if (window.confirm("Remove this section?")) onRemoveSection(section.id);
                  }}
                  className="p-1 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
                <div className="flex gap-1 ml-2 opacity-0 group-hover:opacity-100">
                  {index > 0 && (
                    <button
                      onClick={() => onReorder(index, index - 1)}
                      className="p-1.5 text-xs text-muted-foreground hover:text-brand rounded bg-surface/50 border border-current/20"
                    >
                      <ArrowUp className="h-3 w-3" />
                    </button>
                  )}
                  {index < sections.length - 1 && (
                    <button
                      onClick={() => onReorder(index, index + 1)}
                      className="p-1.5 text-xs text-muted-foreground hover:text-brand rounded bg-surface/50 border border-current/20"
                    >
                      <ArrowDown className="h-3 w-3" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="p-3 border-t border-input">
          <p className="text-xs text-muted-foreground mb-3">Add new section</p>
          <div className="flex flex-wrap gap-2">
            {addable.map((t) => (
              <button
                key={t}
                onClick={() => onAddSection(t)}
                className="text-xs text-muted-foreground hover:text-brand py-1 px-2 rounded-md border border-current/20 transition-colors"
              >
                + {typeLabels[t] || t}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  },
);
SectionList.displayName = "SectionList";
