"use client";

import * as React from "react";
import { SectionWrapper } from "./SectionWrapper";

interface StatisticsProps {
  section: {
    heading?: string;
    subheading?: string;
    stats: Array<{ label: string; value: string; prefix?: string; suffix?: string }>;
  };
  theme: any;
}

export const Statistics = React.forwardRef<HTMLDivElement, StatisticsProps>(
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
      <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
        {section.stats.map((s, i) => (
          <div key={i} className="text-center">
            <p className="text-4xl lg:text-5xl font-bold font-display mb-1">
              {s.prefix ?? ""}{s.value}{s.suffix ?? ""}
            </p>
            <p className="text-sm text-muted-foreground uppercase tracking-wider">
              {s.label}
            </p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  ),
);
Statistics.displayName = "Statistics";
