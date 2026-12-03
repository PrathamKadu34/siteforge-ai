"use client";

import * as React from "react";
import { WebsiteRenderer } from "@/components/website/WebsiteRenderer";
import type { WebsiteDefinition } from "@/lib/schemas/website";
import type { Device } from "@/types";
import { cn } from "@/lib/utils/cn";

interface CenterPreviewProps {
  definition: WebsiteDefinition;
  device: Device;
  className?: string;
}

const deviceWidths: Record<Device, { label: string; className: string }> = {
  desktop: { label: "Desktop", className: "max-w-none" },
  tablet: { label: "Tablet", className: "w-[768px] mx-auto" },
  mobile: { label: "Mobile", className: "w-[390px] mx-auto" },
};

export const CenterPreview = React.forwardRef<HTMLDivElement, CenterPreviewProps>(
  ({ definition, device, className, ...props }, ref) => {
    const { className: deviceClass } = deviceWidths[device];

    return (
      <div
        ref={ref}
        className={cn("flex flex-col items-center justify-center w-full bg-surface border border-input rounded-2xl p-4 relative", className)}
        {...props}
      >
        {/* Device frame for tablet/mobile */}
        {device !== "desktop" && (
          <div className="relative flex flex-col items-center w-full max-w-xs">
            <div className="absolute top-2 left-1/2 -translate-x-1/2 flex gap-1.5">
              <div className="w-3 h-1 rounded-full bg-current/40" />
              <div className="w-1 h-1.5 rounded-full bg-current/40" />
              <div className="w-3 h-1 rounded-full bg-current/40" />
            </div>
            <div className="w-full h-[1.5px] bg-current/20 mb-2" />
          </div>
        )}
        <div className={cn("w-full relative", deviceClass)}>
          <WebsiteRenderer definition={definition} />
        </div>
        {device !== "desktop" && (
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 h-px w-24 rounded-full bg-current/40" />
        )}
      </div>
    );
  },
);
CenterPreview.displayName = "CenterPreview";
