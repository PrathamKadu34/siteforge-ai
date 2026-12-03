"use client";

import * as React from "react";
import { Palette, Layout, Type } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils/cn";
import { TabsRoot, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";

interface RightPanelProps {
  theme: any;
  typography: any;
  onThemeChange: (patch: any) => void;
  onTypographyChange: (patch: any) => void;
  className?: string;
}

const colorFields: Array<{ key: string; label: string }> = [
  { key: "primary", label: "Primary" },
  { key: "secondary", label: "Secondary" },
  { key: "accent", label: "Accent" },
  { key: "background", label: "Background" },
  { key: "surface", label: "Surface" },
  { key: "text", label: "Text" },
  { key: "textMuted", label: "Text Muted" },
];

const fontOptions = [
  { value: "inter", label: "Inter" },
  { value: "playfair", label: "Playfair Display" },
  { value: "montserrat", label: "Montserrat" },
  { value: "roboto", label: "Roboto" },
  { value: "lora", label: "Lora" },
  { value: "system", label: "System" },
];

export const RightPanel = React.forwardRef<HTMLDivElement, RightPanelProps>(
  ({ theme, typography, onThemeChange, onTypographyChange, className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("flex flex-col h-full bg-surface border border-input rounded-xl", className)}
        {...props}
      >
        <div className="p-4 border-b border-input">
          <div className="flex items-center gap-2">
            <Palette className="h-5 w-5 text-brand" />
            <h3 className="font-semibold">Design</h3>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Customize your website theme.
          </p>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          <TabsRoot defaultValue="colors" className="w-full">
            <TabsList className="w-full">
              <TabsTrigger value="colors">Colors</TabsTrigger>
              <TabsTrigger value="typography">Typography</TabsTrigger>
              <TabsTrigger value="layout">Page</TabsTrigger>
            </TabsList>

            <TabsContent value="colors" className="mt-4 space-y-4">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Color palette
              </h4>
              <div className="space-y-3">
                {colorFields.map((field) => (
                  <div key={field.key} className="flex items-center gap-3">
                    <label className="text-xs text-muted-foreground w-20">
                      {field.label}
                    </label>
                    <input
                      type="color"
                      value={theme[field.key] || "#000000"}
                      onChange={(e) =>
                        onThemeChange({ [field.key]: e.target.value })
                      }
                      className="h-9 w-20 rounded-lg border-none bg-transparent cursor-pointer"
                    />
                    <input
                      readOnly
                      value={theme[field.key] || "#000000"}
                      className="text-xs w-16 text-muted-foreground bg-transparent border-none focus:ring-0"
                    />
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="typography" className="mt-4 space-y-4">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Typography
              </h4>
              <div className="space-y-4">
                <div>
                  <label className="text-xs text-muted-foreground mb-2 block">Font family</label>
                  <select
                    value={typography.fontFamily || "inter"}
                    onChange={(e) =>
                      onTypographyChange({ fontFamily: e.target.value })
                    }
                    className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand"
                  >
                    {fontOptions.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-muted-foreground">Heading scale</span>
                    <span className="text-muted-foreground">
                      {(typography.headingScale || 1).toFixed(1)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="2"
                    step="0.1"
                    value={typography.headingScale || 1}
                    onChange={(e) =>
                      onTypographyChange({ headingScale: parseFloat(e.target.value) })
                    }
                    className="w-full accent-brand"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-muted-foreground">Body scale</span>
                    <span className="text-muted-foreground">
                      {(typography.bodyScale || 1).toFixed(1)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="2"
                    step="0.1"
                    value={typography.bodyScale || 1}
                    onChange={(e) =>
                      onTypographyChange({ bodyScale: parseFloat(e.target.value) })
                    }
                    className="w-full accent-brand"
                  />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="layout" className="mt-4 space-y-4">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Page settings
              </h4>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-lg border border-input">
                  <div>
                    <p className="text-sm font-medium">Website name</p>
                    <p className="text-xs text-muted-foreground">Set in project settings</p>
                  </div>
                  <Button size="sm">Edit project</Button>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg border border-input">
                  <div className="flex items-center gap-2">
                    <Type className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">SEO metadata</span>
                  </div>
                  <Button size="sm" variant="outline">Configure</Button>
                </div>
              </div>
            </TabsContent>
          </TabsRoot>
        </div>

        <div className="p-4 border-t border-input">
          <Button variant="outline" className="w-full">
            <Layout className="h-4 w-4 mr-2" /> Reset to default
          </Button>
        </div>
      </div>
    );
  },
);
RightPanel.displayName = "RightPanel";
