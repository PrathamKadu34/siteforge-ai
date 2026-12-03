"use client";

import * as React from "react";
import Link from "next/link";
import { Zap, Mail, Link as LinkIcon, Share } from "lucide-react";
import { cn } from "@/lib/utils/cn";

const footerLinks = {
  Product: [
    { label: "Features", href: "/features" },
    { label: "Pricing", href: "/pricing" },
    { label: "Templates", href: "/#templates" },
    { label: "Docs", href: "/docs" },
  ],
  Company: [
    { label: "About", href: "/#about" },
    { label: "Contact", href: "/#contact" },
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
  ],
};

export const MarketingFooter = React.forwardRef<HTMLDivElement, { className?: string }>(
  ({ className = "", ...props }, ref) => {
    const [year, setYear] = React.useState<number | null>(null);
    React.useEffect(() => {
      setYear(new Date().getFullYear());
    }, []);

    return (
      <footer
        ref={ref}
        className={cn("border-t border-border/50 bg-surface mt-auto", className)}
        {...props}
      >
        <div className="mx-auto max-w-6xl px-4 py-12">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-4 font-display text-xl font-bold tracking-tight">
                <Zap className="h-6 w-6 text-brand" />
                <span>
                  SiteForge <span className="text-muted-foreground text-sm">AI</span>
                </span>
              </div>
              <p className="text-sm text-muted-foreground max-w-xs">
                The AI website builder for modern businesses. Generate, edit, and publish professional websites in seconds.
              </p>
            </div>
            {Object.entries(footerLinks).map(([title, items]) => (
              <div key={title} className="space-y-3">
                <h4 className="text-sm font-semibold text-foreground tracking-tight uppercase">
                  {title}
                </h4>
                {items.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-sm text-muted-foreground hover:text-brand transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            ))}
          </div>
          <div className="border-t border-border/50 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-xs text-muted-foreground">
              © {year || 2026} SiteForge AI Inc. All rights reserved.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-muted-foreground hover:text-brand transition-colors" aria-label="GitHub">
                <LinkIcon className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-brand transition-colors" aria-label="Twitter">
                <Share className="h-5 w-5" />
              </a>
              <a href="mailto:hello@siteforge.example" className="text-muted-foreground hover:text-brand transition-colors" aria-label="Email">
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    );
  },
);
MarketingFooter.displayName = "MarketingFooter";
