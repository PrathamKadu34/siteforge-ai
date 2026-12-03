"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { SectionWrapper } from "./SectionWrapper";

interface NavbarProps {
  section: {
    logo?: { text: string; url: string };
    links?: Array<{ label: string; href: string }>;
    cta?: { label: string; href: string };
  };
  theme: any;
}

export const Navbar = React.forwardRef<HTMLDivElement, NavbarProps>(
  ({ section, theme, ...props }, ref) => (
    <nav
      ref={ref}
      className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 backdrop-blur-md bg-background/80"
      style={{ color: theme.text || "#ffffff" }}
      {...props}
    >
      <div className="mx-auto max-w-6xl px-4 h-16 flex items-center justify-between">
        <Link
          href={section.logo?.url || "/"}
          className="flex items-center gap-2 font-display text-xl font-bold tracking-tight"
        >
          {section.logo?.text || "SiteForge"}
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {section.links?.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground hover:text-brand transition-colors"
            >
              {link.label}
            </Link>
          ))}
          {section.cta && (
            <a
              href={section.cta.href}
              className="px-4 py-2 rounded-lg bg-brand text-brand-foreground text-sm font-medium hover:brightness-110 transition-colors"
            >
              {section.cta.label}
            </a>
          )}
        </div>

        <div className="md:hidden flex items-center gap-2">
          <button
            className="text-muted-foreground hover:text-foreground"
            aria-label="Toggle menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>
    </nav>
  ),
);
Navbar.displayName = "Navbar";
