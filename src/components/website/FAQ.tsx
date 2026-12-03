"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { SectionWrapper } from "./SectionWrapper";

interface FAQProps {
  section: {
    heading?: string;
    subheading?: string;
    faqs: Array<{ question: string; answer: string }>;
  };
  theme: any;
}

export const FAQ = React.forwardRef<HTMLDivElement, FAQProps>(
  ({ section, theme, ...props }, ref) => (
    <SectionWrapper section={section} theme={theme} {...props}>
      <div className="text-center mb-12 max-w-3xl mx-auto">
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
      <div className="space-y-3 max-w-3xl mx-auto">
        {section.faqs.map((faq, i) => (
          <div key={i} className="rounded-xl border border-input bg-surface overflow-hidden">
            <button
              className="flex w-full items-center justify-between px-6 py-4 text-left font-semibold transition-colors hover:bg-current/5"
              aria-expanded="false"
            >
              {faq.question}
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            </button>
            <div className="px-6 pb-4">
              <p className="text-sm text-muted-foreground leading-relaxed">{faq.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  ),
);
FAQ.displayName = "FAQ";
