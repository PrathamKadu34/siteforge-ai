"use client";

import * as React from "react";
import { cn } from "@/lib/utils/cn";
import {
  componentRegistry,
  isAllowedSectionType,
} from "./registry";
import type { WebsiteDefinition } from "@/lib/schemas/website";

interface WebsiteRendererProps {
  definition: WebsiteDefinition;
  className?: string;
}

/**
 * Renders a website definition using only allowlisted components.
 * Any section type not in the registry is skipped — this is a security
 * boundary that prevents untrusted/AI-generated component types from
 * being rendered.
 */
export function WebsiteRenderer({ definition, className }: WebsiteRendererProps) {
  const { theme, typography, sections, footer, navigation } = definition;

  const orderedSections = [...sections]
    .filter((s) => isAllowedSectionType(s.type))
    .sort((a, b) => (a.order || 0) - (b.order || 0));

  const hasNavbar = orderedSections.some((s) => s.type === "navbar");

  return (
    <div className={cn("relative", className)}>
      {navigation.links.length > 0 && !hasNavbar ? (
        <componentRegistry.navbar
          key="auto-navbar"
          section={{
            id: "auto-navbar",
            type: "navbar",
            enabled: true,
            order: -1,
            padding: "small",
            background: "none",
            alignment: "left",
            links: navigation.links,
          }}
          theme={theme}
          typography={typography}
        />
      ) : null}

      <main className="relative">
        {orderedSections.map((section) => {
          const Component = componentRegistry[section.type];
          if (!Component) return null;
          return (
            <Component
              key={section.id}
              section={section}
              theme={theme}
              typography={typography}
            />
          );
        })}
      </main>

      <componentRegistry.footer
        section={footer}
        theme={theme}
        typography={typography}
        key="footer"
      />
    </div>
  );
}
