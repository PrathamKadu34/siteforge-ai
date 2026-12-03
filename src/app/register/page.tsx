"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Lock, User, ArrowRight } from "lucide-react";
import { useToast } from "@/components/ui/toast";

export default function RegisterPage() {
  const [email, setEmail] = React.useState("");
  const [fullName, setFullName] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const { addToast } = useToast();

  const demoMode = typeof process !== "undefined" && process.env.NEXT_PUBLIC_DEMO_MODE === "true";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !fullName || !password) return;
    setLoading(true);
    try {
      if (demoMode) {
        localStorage.setItem(
          "siteforge_demo_user",
          JSON.stringify({ id: "demo-user-1", email, full_name: fullName }),
        );
        addToast({ title: "Account created", description: "Signed in as demo user.", variant: "success" });
        window.location.href = "/dashboard";
        return;
      }
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, full_name: fullName, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Registration failed");
      addToast({ title: "Account created", description: "Please log in.", variant: "success" });
      window.location.href = "/login";
    } catch (err: any) {
      addToast({ title: "Registration failed", description: err.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-svh items-center justify-center bg-surface px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Create account</CardTitle>
          <CardDescription>Start building your first AI website</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2 rounded-lg border border-input bg-background px-3 py-2">
                <User className="h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="flex-1 bg-transparent border-none outline-none placeholder:text-muted-foreground"
                />
              </div>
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
              Create account
            </Button>
          </form>
          {demoMode && (
            <div className="mt-4 p-3 rounded-lg border border-current/20 bg-current/5 text-[11px] text-muted-foreground">
              Demo mode: any details create a local demo session.
            </div>
          )}
        </CardContent>
        <CardFooter className="flex flex-col gap-3">
          <p className="text-[12px] text-center text-muted-foreground">
            Already have an account?{" "}
            <Link href="/login" className="text-brand hover:underline font-medium">
              Sign in
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
