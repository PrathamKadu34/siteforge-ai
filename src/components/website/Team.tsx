"use client";

import * as React from "react";
import Image from "next/image";
import { SectionWrapper } from "./SectionWrapper";

interface TeamProps {
  section: {
    heading?: string;
    subheading?: string;
    members: Array<{
      name: string;
      role: string;
      bio?: string;
      image?: { src: string; alt?: string };
      social?: Array<{ platform: string; url: string }>;
    }>;
  };
  theme: any;
}

export const Team = React.forwardRef<HTMLDivElement, TeamProps>(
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
      <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {section.members.map((m, i) => (
          <div key={i} className="flex flex-col items-center gap-3">
            {m.image ? (
              <Image
                src={m.image.src}
                alt={m.image.alt || m.name}
                className="h-32 w-32 rounded-full object-cover mb-2 border border-current/10"
                sizes="120px"
                loading="lazy"
              />
            ) : (
              <div className="h-32 w-32 rounded-full border-2 border-dashed border-current/20 mb-2 flex items-center justify-center text-muted-foreground" />
            )}
            <h4 className="font-semibold">{m.name}</h4>
            <p className="text-xs text-brand">{m.role}</p>
            {m.bio && (
              <p className="text-xs text-muted-foreground text-center mb-2 line-clamp-3">
                {m.bio}
              </p>
            )}
            {m.social && m.social.length > 0 && (
              <div className="flex gap-2">
                {m.social.map((s, j) => (
                  <a
                    key={j}
                    href={s.url}
                    className="w-7 h-7 rounded-full border border-current/30 flex items-center justify-center text-muted-foreground hover:text-brand transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {s.platform.charAt(0).toUpperCase()}
                  </a>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </SectionWrapper>
  ),
);
Team.displayName = "Team";
