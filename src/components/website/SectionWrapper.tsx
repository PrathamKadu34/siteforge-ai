"use client";

import * as React from "react";
import { cn } from "@/lib/utils/cn";

interface SectionWrapperProps {
  children: React.ReactNode;
  section: any;
  theme: any;
  className?: string;
}

export const SectionWrapper = React.forwardRef<HTMLDivElement, SectionWrapperProps>(
  ({ children, section, theme, className, ...props }, ref) => {
    if (section.enabled === false) return null;

    const paddingMap: Record<string, string> = {
      none: "py-0",
      small: "py-8",
      medium: "py-12",
      large: "py-16",
      xlarge: "py-24",
    };

    const backgroundMap: Record<string, string> = {
      none: "transparent",
      primary: theme.primary || "#0ea5e9",
      secondary: theme.surface || "#1e293b",
      dark: theme.background || "#0f172a",
      light: "#ffffff",
      accent: theme.accent || "#f59e0b",
    };

    const alignmentMap: Record<string, string> = {
      left: "items-start text-left",
      center: "items-center text-center",
      right: "items-end text-right",
    };

    const bgColor = backgroundMap[section.background || "none"] || "transparent";
    const isDarkBg =
      section.background === "dark" ||
      section.background === "primary" ||
      section.background === "accent";
    const textColor = isDarkBg ? theme.text || "#ffffff" : theme.textMuted || "#94a3b8";

    return (
      <section
        ref={ref}
        className={cn(
          "relative w-full overflow-hidden",
          paddingMap[section.padding || "medium"],
          alignmentMap[section.alignment || "center"],
          className,
        )}
        style={{
          backgroundColor: bgColor,
          color: textColor,
        }}
        {...props}
      >
        <div className="mx-auto max-w-6xl px-4 w-full relative z-10">
          {children}
        </div>
      </section>
    );
  },
);
SectionWrapper.displayName = "SectionWrapper";
