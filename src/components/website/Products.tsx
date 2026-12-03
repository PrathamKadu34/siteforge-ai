"use client";

import * as React from "react";
import Image from "next/image";
import { SectionWrapper } from "./SectionWrapper";

interface ProductsProps {
  section: {
    heading?: string;
    subheading?: string;
    products: Array<{ title: string; desc: string; price?: string; image?: { src: string; alt?: string } }>;
  };
  theme: any;
}

export const Products = React.forwardRef<HTMLDivElement, ProductsProps>(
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
      <div className="grid md:grid-cols-3 gap-6">
        {section.products.map((p, i) => (
          <div key={i} className="rounded-xl border border-input bg-surface p-6">
            {p.image ? (
              <Image
                src={p.image.src}
                alt={p.image.alt || "Product"}
                fill
                className="h-48 rounded-xl object-cover mb-4 border border-current/10"
                sizes="(max-width: 1024px) 100vw, 33vw"
                loading="lazy"
              />
            ) : (
              <div className="h-48 rounded-xl border-2 border-dashed border-current/20 mb-4 flex items-center justify-center text-muted-foreground" />
            )}
            <h4 className="text-lg font-semibold mb-2">{p.title}</h4>
            <p className="text-muted-foreground text-sm mb-3 leading-relaxed">{p.desc}</p>
            {p.price && (
              <p className="text-brand font-bold text-sm">{p.price}</p>
            )}
          </div>
        ))}
      </div>
    </SectionWrapper>
  ),
);
Products.displayName = "Products";
