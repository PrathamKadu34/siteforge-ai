"use client";

import * as React from "react";
import Image from "next/image";
import { SectionWrapper } from "./SectionWrapper";

interface TestimonialsProps {
  section: {
    heading?: string;
    subheading?: string;
    testimonials: Array<{
      name: string;
      role?: string;
      rating: number;
      text: string;
      avatar?: { src: string; alt?: string };
    }>;
  };
  theme: any;
}

export const Testimonials = React.forwardRef<HTMLDivElement, TestimonialsProps>(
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
        {section.testimonials.map((t, i) => (
          <div key={i} className="rounded-xl border border-input bg-surface p-8">
            <div className="flex gap-1 text-yellow-400 mb-4 text-sm">
              {Array.from({ length: t.rating }).map(() => (
                <span key={Math.random()}>★</span>
              ))}
            </div>
            <p className="text-muted-foreground leading-relaxed mb-6">
              " {t.text} "
            </p>
            <div className="flex items-center gap-3">
              {t.avatar ? (
                <Image
                  src={t.avatar.src}
                  alt={t.avatar.alt || "avatar"}
                  className="h-10 w-10 rounded-full object-cover"
                  sizes="40px"
                  loading="lazy"
                />
              ) : (
                <div className="h-10 w-10 rounded-full border border-current/30 flex items-center justify-center text-muted-foreground">
                  ?
                </div>
              )}
              <div>
                <h4 className="font-semibold text-sm">{t.name}</h4>
                {t.role && <p className="text-xs text-muted-foreground">{t.role}</p>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  ),
);
Testimonials.displayName = "Testimonials";
