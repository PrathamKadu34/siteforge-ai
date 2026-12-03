"use client";

import * as React from "react";
import { cn } from "@/lib/utils/cn";
import { SectionWrapper } from "./SectionWrapper";

interface PricingProps {
  section: {
    heading?: string;
    subheading?: string;
    plans: Array<{
      name: string;
      price: string;
      description?: string;
      features: string[];
      popular?: boolean;
      cta?: { label: string; href: string };
    }>;
  };
  theme: any;
}

export const Pricing = React.forwardRef<HTMLDivElement, PricingProps>(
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
      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {section.plans.map((plan, i) => (
          <div
            key={i}
            className={cn(
              "rounded-2xl border p-8 flex flex-col relative",
              plan.popular
                ? "border-brand bg-brand/5 shadow-glow"
                : "border-input bg-surface",
            )}
          >
            {plan.popular && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs font-bold bg-brand text-brand-foreground uppercase tracking-wider">
                Popular
              </span>
            )}
            <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
            <p className="text-3xl font-bold font-display mb-1">{plan.price}</p>
            {plan.description && (
              <p className="text-muted-foreground text-sm mb-6">{plan.description}</p>
            )}
            <ul className="space-y-3 mb-8 flex-1">
              {plan.features.map((f, j) => (
                <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="text-brand">✓</span> {f}
                </li>
              ))}
            </ul>
            {plan.cta && (
              <a
                href={plan.cta.href}
                className={cn(
                  "px-6 py-3 rounded-xl text-sm font-semibold text-center transition-colors",
                  plan.popular
                    ? "bg-brand text-brand-foreground hover:brightness-110"
                    : "border border-current/30 text-current hover:bg-current/5",
                )}
              >
                {plan.cta.label}
              </a>
            )}
          </div>
        ))}
      </div>
    </SectionWrapper>
  ),
);
Pricing.displayName = "Pricing";
