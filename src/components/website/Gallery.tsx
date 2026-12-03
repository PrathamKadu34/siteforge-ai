"use client";

import * as React from "react";
import Image from "next/image";
import { SectionWrapper } from "./SectionWrapper";

interface GalleryProps {
  section: {
    heading?: string;
    subheading?: string;
    images: Array<{ src: string; alt?: string }>;
  };
  theme: any;
}

export const Gallery = React.forwardRef<HTMLDivElement, GalleryProps>(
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
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {section.images.map((img, i) => (
          <div key={i} className="aspect-square rounded-xl overflow-hidden border border-current/10 group">
            <Image
              src={img.src}
              alt={img.alt || "Gallery image"}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              sizes="(max-width: 1024px) 50vw, 25vw"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </SectionWrapper>
  ),
);
Gallery.displayName = "Gallery";
