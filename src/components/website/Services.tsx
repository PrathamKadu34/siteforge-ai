"use client";

import * as React from "react";
import { SectionWrapper } from "./SectionWrapper";

interface ServicesProps {
  section: {
    heading?: string;
    subheading?: string;
    services: Array<{ title: string; desc: string; price?: string; icon?: string }>;
  };
  theme: any;
}

export const Services = React.forwardRef<HTMLDivElement, ServicesProps>(
  ({ section, theme, ...props }, ref) => (
    <SectionWrapper section={section} theme={theme} {...props}>
      <div className="text-center mb-12">
        {section.subheading && (
          <p className="text-sm font-semibold text-brand uppercase tracking-wider mb-3">
            {section.subheading}
          </p>
        )}
        {section.heading && (
          <h2 className="text-3xl font-display font-bold mb-4 leading-tight">
            {section.heading}
          </h2>
        )}
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {section.services.map((s, i) => (
          <div
            key={i}
            className="rounded-xl border border-input bg-surface p-8 hover:border-brand/50 transition-colors"
          >
            <div className="w-10 h-10 rounded-lg bg-brand/10 flex items-center justify-center text-brand mb-4 text-xl">
              {s.icon || "⭐"}
            </div>
            <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
            <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{s.desc}</p>
            {s.price && (
              <p className="text-brand font-bold text-sm">{s.price}</p>
            )}
          </div>
        ))}
      </div>
    </SectionWrapper>
  ),
);
Services.displayName = "Services";
