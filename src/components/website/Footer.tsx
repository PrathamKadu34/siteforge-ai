"use client";

import * as React from "react";
import Link from "next/link";
import { SectionWrapper } from "./SectionWrapper";

interface FooterProps {
  section: {
    heading?: string;
    subheading?: string;
    links: Array<{ label: string; href: string }>;
    copyright?: string;
    socialLinks?: Array<{ platform: string; url: string }>;
  };
  theme: any;
}

export const Footer = React.forwardRef<HTMLDivElement, FooterProps>(
  ({ section, theme, ...props }, ref) => (
    <SectionWrapper section={section} theme={theme} {...props}>
      <div className="flex flex-col lg:flex-row gap-8 items-center justify-between border-t border-current/10 pt-8">
        <div>
          {section.heading && (
            <h3 className="font-display font-bold text-lg">{section.heading}</h3>
          )}
          {section.subheading && (
            <p className="text-sm text-muted-foreground">{section.subheading}</p>
          )}
        </div>
        <div className="flex gap-6">
          {section.links.map((l, i) => (
            <Link
              key={i}
              href={l.href}
              className="text-sm text-muted-foreground hover:text-brand transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </div>
        <div className="flex gap-3">
          {section.socialLinks?.map((s, i) => (
            <a
              key={i}
              href={s.url}
              className="w-8 h-8 rounded-full border border-current/30 flex items-center justify-center text-muted-foreground hover:text-brand transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              {s.platform.charAt(0).toUpperCase()}
            </a>
          ))}
        </div>
      </div>
      {section.copyright && (
        <p className="mt-8 text-xs text-muted-foreground text-center">
          {section.copyright}
        </p>
      )}
    </SectionWrapper>
  ),
);
Footer.displayName = "Footer";
