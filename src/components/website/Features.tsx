"use client";

import * as React from "react";
import { SectionWrapper } from "./SectionWrapper";

interface FeaturesProps {
  section: {
    heading?: string;
    subheading?: string;
    features: Array<{ title: string; desc: string; icon?: string }>;
  };
  theme: any;
}

export const Features = React.forwardRef<HTMLDivElement, FeaturesProps>(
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
        {section.features.map((f, i) => (
          <div key={i} className="rounded-xl border border-input bg-surface p-6">
            <h4 className="text-lg font-semibold mb-2">{f.title}</h4>
            <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  ),
);
Features.displayName = "Features";
