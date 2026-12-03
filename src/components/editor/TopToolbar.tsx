"use client";

import * as React from "react";
import { Save, Upload, Code, Play, RefreshCw, Eye, MoreHorizontal, Crown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils/cn";

interface TopToolbarProps {
  projectName: string;
  onRename: (name: string) => void;
  isSaving: boolean;
  isPublishing: boolean;
  canPublish: boolean;
  canExport: boolean;
  onSave: () => void;
  onPublish: () => void;
  onExport: () => void;
  onPreview: () => void;
  demo?: boolean;
  className?: string;
}

export const TopToolbar = React.forwardRef<HTMLDivElement, TopToolbarProps>(
  ({
    projectName,
    onRename,
    isSaving,
    isPublishing,
    canPublish,
    canExport,
    onSave,
    onPublish,
    onExport,
    onPreview,
    demo,
    className,
    ...props
  }, ref) => (
    <div
      ref={ref}
      className={cn("flex items-center justify-between gap-4 px-6 py-4 border-b border-input bg-surface/50", className)}
      {...props}
    >
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3">
          <Input
            value={projectName}
            onChange={(e) => onRename(e.target.value)}
            className="w-64 text-sm font-medium bg-transparent border-none focus:ring-0"
          />
          {demo && (
            <Badge variant="outline" className="text-xs">Demo</Badge>
          )}
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={onSave}
            isLoading={isSaving}
            disabled={isSaving}
          >
            <Save className="h-4 w-4 mr-2" /> Save
          </Button>
          <Button size="sm" variant="outline" onClick={onPreview}>
            <Eye className="h-4 w-4 mr-2" /> Preview
          </Button>
          <Button
            size="sm"
            onClick={onPublish}
            disabled={isPublishing || !canPublish}
            isLoading={isPublishing}
          >
            {isPublishing ? (
              <>
                <RefreshCw className="h-4 w-4 mr-2 animate-spin" /> Publishing...
              </>
            ) : (
              <>
                <Upload className="h-4 w-4 mr-2" /> Publish
              </>
            )}
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {canExport ? (
          <Button size="sm" variant="outline" onClick={onExport}>
            <Code className="h-4 w-4 mr-2" /> Export
          </Button>
        ) : (
          <Button size="sm" variant="outline" disabled>
            <Crown className="h-4 w-4 mr-2" /> Export
          </Button>
        )}
        <Button size="sm" variant="ghost">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </div>
    </div>
  ),
);
TopToolbar.displayName = "TopToolbar";
