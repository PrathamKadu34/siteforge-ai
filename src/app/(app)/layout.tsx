"use client";

// The app shell reads the current route (usePathname) for active-nav
// highlighting, which is only known at runtime. Opt out of static
// prerendering so dynamic routes (e.g. /editor/[projectId]) render correctly.
export const dynamic = "force-dynamic";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Zap, LayoutDashboard, Plus, Settings, CreditCard, LogOut, User, Rocket, Monitor } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { cn } from "@/lib/utils/cn";
import { useToast } from "@/components/ui/toast";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/new", label: "New Project", icon: Plus },
  { href: "/account", label: "Account", icon: Settings },
  { href: "/subscription", label: "Subscription", icon: CreditCard },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = React.useState(false);
  const [openUser, setOpenUser] = React.useState(false);
  const { addToast } = useToast();

  const demoUser = (() => {
    try {
      return JSON.parse(localStorage.getItem("siteforge_demo_user") || "null");
    } catch {
      return null;
    }
  })();

  const handleLogout = () => {
    localStorage.removeItem("siteforge_demo_user");
    addToast({ title: "Logged out", variant: "success" });
    window.location.href = "/login";
  };

  return (
    <div className="flex h-screen flex-col lg:flex-row overflow-hidden bg-shell-900">
      {/* Sidebar */}
      <aside
        className={cn(
          "hidden lg:flex lg:w-72 flex-col border-r border-shell-700 bg-shell-900/50 backdrop-blur",
          collapsed ? "w-20" : "",
        )}
      >
        <div className="flex items-center justify-between h-16 px-4">
          <Link href="/dashboard" className="flex items-center gap-2 font-display text-lg font-bold tracking-tight">
            <Zap className="h-5 w-5 text-brand" />
            {!collapsed && <span>SiteForge <span className="text-muted-foreground text-sm">AI</span></span>}
          </Link>
          <button
            onClick={() => setCollapsed((c) => !c)}
            className="rounded-lg p-2 text-muted-foreground hover:text-foreground hover:bg-shell-800 transition-colors"
            aria-label="Toggle sidebar"
          >
            {collapsed ? (
              <Rocket className="h-5 w-5" />
            ) : (
              <LayoutDashboard className="h-5 w-5" />
            )}
          </button>
        </div>

        <nav className="flex-1 px-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpenUser(false)}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-brand text-brand-foreground shadow-sm"
                    : "text-muted-foreground hover:bg-shell-800 hover:text-foreground",
                )}
              >
                <Icon className={cn("h-5 w-5", active ? "" : "opacity-70")} />
                {!collapsed && <span>{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-shell-700">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setOpenUser((o) => !o)}>
            <Avatar className="h-9 w-9" src={demoUser?.avatar_url} />
            <div className={cn("min-w-0", collapsed ? "hidden" : "")}>
              <p className="text-sm font-medium truncate">{demoUser?.full_name || "Demo User"}</p>
              <p className="text-xs text-muted-foreground truncate">{demoUser?.email || "demo@example.com"}</p>
            </div>
            <button
              className={cn("p-1 text-muted-foreground hover:text-foreground", collapsed ? "ml-auto" : "")}
              onClick={(e) => {
                e.stopPropagation();
                setOpenUser((o) => !o);
              }}
            >
              <User className="h-4 w-4" />
            </button>
          </div>
          {openUser && (
            <div className="mt-2 space-y-1">
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-400 hover:bg-red-400/10 transition-colors"
              >
                <LogOut className="h-4 w-4" /> Sign out
              </button>
            </div>
          )}
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden bg-background">
        <div className="flex-none h-16 border-b border-border flex items-center justify-between px-6 lg:px-8">
          <div className="hidden lg:flex items-center gap-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              SiteForge AI
            </span>
          </div>
          <div className="flex items-center gap-3">
            <a href="/" target="_blank" rel="noopener noreferrer" className="text-xs text-muted-foreground hover:text-foreground underline">
              View your sites
            </a>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-6 lg:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
