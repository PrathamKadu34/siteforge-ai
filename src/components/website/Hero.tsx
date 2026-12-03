"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils/cn";
import { SectionWrapper } from "./SectionWrapper";

interface HeroProps {
  section: {
    badge?: string;
    heading: string;
    subheading: string;
    cta?: { label: string; href: string };
    image?: { src: string; alt?: string };
  };
  theme: any;
  typography: any;
}

export const Hero = React.forwardRef<HTMLDivElement, HeroProps>(
  ({ section, theme, typography, ...props }, ref) => (
    <SectionWrapper section={section} theme={theme} {...props}>
      <div className="grid lg:grid-cols-2 gap-10 items-center">
        <div>
          {section.badge && (
            <span className="inline-block mb-4 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase opacity-80 border border-current/20">
              {section.badge}
            </span>
          )}
          <h1
            className={cn(
              "text-4xl lg:text-6xl font-display font-bold tracking-tight leading-tight mb-6",
              typography?.fontFamily === "playfair" ? "italic" : "",
            )}
            style={{
              fontFamily: typographyFont(typography),
            }}
          >
            {section.heading}
          </h1>
          <p className="text-lg lg:text-xl text-muted-foreground mb-8 max-w-xl leading-relaxed">
            {section.subheading}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            {section.cta && (
              <a
                href={section.cta.href}
                className="px-6 py-3 rounded-xl bg-brand text-brand-foreground text-sm font-semibold hover:brightness-110 transition-colors shadow-glow"
              >
                {section.cta.label}
              </a>
            )}
            <a href="#contact" className="px-6 py-3 rounded-xl border border-current/30 text-sm font-semibold hover:bg-current/5 transition-colors">
              Learn more
            </a>
          </div>
        </div>
        <div className="hidden lg:block relative">
          {section.image ? (
            <Image
              src={section.image.src}
              alt={section.image.alt || "Hero image"}
              fill
              className="rounded-2xl object-cover shadow-2xl border border-current/10"
              sizes="(max-width: 1024px) 100vw, 50vw"
              loading="lazy"
            />
          ) : (
            <div className="h-80 w-full rounded-2xl border-2 border-dashed border-current/20 flex items-center justify-center text-muted-foreground">
              Preview image
            </div>
          )}
        </div>
      </div>
    </SectionWrapper>
  ),
);
Hero.displayName = "Hero";

function typographyFont(typography: any) {
  const map: Record<string, string> = {
    inter: "var(--font-sans)",
    playfair: "var(--font-display)",
    montserrat: "var(--font-sans)",
    roboto: "var(--font-sans)",
    lora: "var(--font-display)",
    system: "ui-sans-serif, system-ui, sans-serif",
  };
  return map[typography?.fontFamily] || "var(--font-sans)";
}
