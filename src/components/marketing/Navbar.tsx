"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Zap } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { Button } from "@/components/ui/button";

const links = [
  { href: "/", label: "Home" },
  { href: "/features", label: "Features" },
  { href: "/pricing", label: "Pricing" },
  { href: "/docs", label: "Docs" },
];

export const MarketingNavbar = React.forwardRef<HTMLDivElement, { className?: string }>(
  ({ className = "", ...props }, ref) => {
    const pathname = usePathname();
    const [open, setOpen] = React.useState(false);

    return (
      <nav
        ref={ref}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-md",
          className,
        )}
        {...props}
      >
        <div className="mx-auto max-w-6xl px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-display text-xl font-bold tracking-tight">
            <Zap className="h-6 w-6 text-brand" />
            <span>SiteForge <span className="text-muted-foreground text-sm">AI</span></span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  "text-sm font-medium transition-colors",
                  pathname === l.href ? "text-brand" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {l.label}
              </Link>
            ))}
            <Link href="/dashboard" className="hidden md:flex items-center gap-2 text-sm font-medium">
              <Zap className="h-4 w-4" /> Dashboard
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm font-medium text-muted-foreground hover:text-foreground">
              Log in
            </Link>
            <Link href="/register" className="btn-primary rounded-lg text-sm">
              Start free
            </Link>
            <button
              className="md:hidden p-2 text-muted-foreground hover:text-foreground"
              onClick={() => setOpen((o) => !o)}
              aria-label="Toggle menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="md:hidden border-t border-border/50 bg-background p-4 space-y-4">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={cn("block text-sm font-medium transition-colors", pathname === l.href ? "text-brand" : "text-muted-foreground hover:text-foreground")}
              >
                {l.label}
              </Link>
            ))}
            <Link href="/dashboard" onClick={() => setOpen(false)} className="block text-sm font-medium text-muted-foreground hover:text-foreground flex items-center gap-2">
              <Zap className="h-4 w-4" /> Dashboard
            </Link>
            <div className="flex gap-3">
              <Link href="/login" className="text-sm font-medium text-muted-foreground hover:text-foreground">Log in</Link>
              <Link href="/register" className="btn-primary rounded-lg text-sm w-full text-center">Start free</Link>
            </div>
          </div>
        )}
      </nav>
    );
  },
);
MarketingNavbar.displayName = "MarketingNavbar";
