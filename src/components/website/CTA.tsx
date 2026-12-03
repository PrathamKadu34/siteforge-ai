"use client";

import * as React from "react";
import { SectionWrapper } from "./SectionWrapper";

interface CTAProps {
  section: {
    heading: string;
    subheading?: string;
    cta: { label: string; href: string };
  };
  theme: any;
}

export const CTA = React.forwardRef<HTMLDivElement, CTAProps>(
  ({ section, theme, ...props }, ref) => (
    <SectionWrapper section={section} theme={theme} {...props}>
      <div className="text-center">
        <h2 className="text-3xl font-display font-bold mb-4 leading-tight">
          {section.heading}
        </h2>
        {section.subheading && (
          <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto leading-relaxed">
            {section.subheading}
          </p>
        )}
        <a
          href={section.cta.href}
          className="px-8 py-4 rounded-xl bg-brand text-brand-foreground text-lg font-bold hover:brightness-110 transition-colors shadow-glow inline-block"
        >
          {section.cta.label}
        </a>
      </div>
    </SectionWrapper>
  ),
);
CTA.displayName = "CTA";
