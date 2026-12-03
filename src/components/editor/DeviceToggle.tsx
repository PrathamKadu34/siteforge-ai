"use client";

import * as React from "react";
import { Laptop, Tablet, Smartphone, Monitor } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import type { Device } from "@/types";

interface DeviceToggleProps {
  device: Device;
  onChange: (device: Device) => void;
  className?: string;
}

const devices: Array<{ value: Device; label: string; icon: React.ElementType }> = [
  { value: "desktop", label: "Desktop", icon: Monitor },
  { value: "tablet", label: "Tablet", icon: Tablet },
  { value: "mobile", label: "Mobile", icon: Smartphone },
];

export const DeviceToggle = React.forwardRef<HTMLDivElement, DeviceToggleProps>(
  ({ device, onChange, className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("flex items-center gap-1 rounded-lg border border-input bg-surface p-1", className)}
      {...props}
    >
      {devices.map((d) => {
        const Icon = d.icon;
        const active = device === d.value;
        return (
          <button
            key={d.value}
            onClick={() => onChange(d.value)}
            className={cn(
              "flex items-center justify-center w-10 h-9 rounded-md transition-colors text-xs font-medium",
              active
                ? "bg-brand text-brand-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground hover:bg-current/5",
            )}
            aria-pressed={active}
            title={d.label}
          >
            <Icon className={cn("h-4 w-4", active ? "" : "opacity-70")} />
          </button>
        );
      })}
    </div>
  ),
);
DeviceToggle.displayName = "DeviceToggle";
