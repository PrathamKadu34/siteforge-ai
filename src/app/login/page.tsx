"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Lock, ArrowRight } from "lucide-react";
import { useToast } from "@/components/ui/toast";

export default function LoginPage() {
  const router = useRouter();
  const pathname = usePathname();
  const callbackUrl = new URLSearchParams(pathname.split("?")[1] || "").get("callbackUrl") || "/dashboard";
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const { addToast } = useToast();

  const demoMode = typeof process !== "undefined" && process.env.NEXT_PUBLIC_DEMO_MODE === "true";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (demoMode) {
        // Demo mode: create a local demo session.
        localStorage.setItem("siteforge_demo_user", JSON.stringify({ id: "demo-user-1", email, full_name: "Demo User" }));
        addToast({ title: "Welcome back", description: "Signed in as demo user.", variant: "success" });
        router.push(callbackUrl);
        return;
      }
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Login failed");
      addToast({ title: "Logged in", variant: "success" });
      router.push(callbackUrl);
    } catch (err: any) {
      addToast({ title: "Login failed", description: err.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-svh items-center justify-center bg-surface px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Welcome back</CardTitle>
          <CardDescription>Sign in to your SiteForge AI account</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2 rounded-lg border border-input bg-background px-3 py-2">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="email@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-transparent border-none outline-none placeholder:text-muted-foreground"
                />
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-input bg-background px-3 py-2">
                <Lock className="h-4 w-4 text-muted-foreground" />
                <Input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="flex-1 bg-transparent border-none outline-none placeholder:text-muted-foreground"
                />
              </div>
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? <ArrowRight className="h-4 w-4 animate-spin" /> : null}
              Sign in
            </Button>
          </form>
          {demoMode && (
            <div className="mt-4 p-3 rounded-lg border border-current/20 bg-current/5 text-[11px] text-muted-foreground">
              Demo mode: any email/password signs you in as a demo user.
            </div>
          )}
        </CardContent>
        <CardFooter className="flex flex-col gap-3">
          <p className="text-[12px] text-center text-muted-foreground">
            Don't have an account?{" "}
            <Link href="/register" className="text-brand hover:underline font-medium">
              Create one
            </Link>
          </p>
          <p className="text-[12px] text-center text-muted-foreground">
            <Link href="/forgot-password" className="text-muted-foreground hover:text-brand hover:underline">
              Forgot your password?
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
