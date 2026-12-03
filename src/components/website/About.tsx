"use client";

import * as React from "react";
import Image from "next/image";
import { SectionWrapper } from "./SectionWrapper";

interface AboutProps {
  section: {
    heading?: string;
    subheading?: string;
    body?: string;
    image?: { src: string; alt?: string };
    features?: Array<{ title: string; desc: string }>;
  };
  theme: any;
}

export const About = React.forwardRef<HTMLDivElement, AboutProps>(
  ({ section, theme, ...props }, ref) => (
    <SectionWrapper section={section} theme={theme} {...props}>
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="lg:order-2">
          {section.image ? (
            <Image
              src={section.image.src}
              alt={section.image.alt || "About image"}
              fill
              className="rounded-2xl object-cover shadow-xl border border-current/10"
              sizes="(max-width: 1024px) 100vw, 50vw"
              loading="lazy"
            />
          ) : (
            <div className="h-72 w-full rounded-2xl border-2 border-dashed border-current/20 flex items-center justify-center text-muted-foreground">
              About image
            </div>
          )}
        </div>
        <div>
          {section.subheading && (
            <p className="text-sm font-semibold text-brand uppercase tracking-wider mb-3">
              {section.subheading}
            </p>
          )}
          {section.heading && (
            <h2 className="text-3xl font-display font-bold mb-6 leading-tight">
              {section.heading}
            </h2>
          )}
          {section.body && (
            <p className="text-muted-foreground mb-8 leading-relaxed max-w-lg">
              {section.body}
            </p>
          )}
          {section.features && section.features.length > 0 && (
            <div className="grid gap-4">
              {section.features.map((f, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <div className="w-8 h-8 rounded-lg bg-brand/10 flex items-center justify-center text-brand shrink-0">
                    {String.fromCodePoint(0x2713)}
                  </div>
                  <div>
                    <h4 className="font-semibold">{f.title}</h4>
                    <p className="text-sm text-muted-foreground">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </SectionWrapper>
  ),
);
About.displayName = "About";
