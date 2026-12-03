"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { User, Mail, Lock, LogOut, Zap } from "lucide-react";
import { useToast } from "@/components/ui/toast";

export default function AccountPage() {
  const [fullName, setFullName] = React.useState("Demo User");
  const [email, setEmail] = React.useState("demo@example.com");
  const [loading, setLoading] = React.useState(false);
  const { addToast } = useToast();

  const demoMode = typeof process !== "undefined" && process.env.NEXT_PUBLIC_DEMO_MODE === "true";

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (demoMode) {
        localStorage.setItem(
          "siteforge_demo_user",
          JSON.stringify({ id: "demo-user-1", email, full_name: fullName }),
        );
        addToast({ title: "Saved", description: "Profile updated (demo).", variant: "success" });
        return;
      }
      const res = await fetch("/api/account", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ full_name: fullName, email }),
      });
      if (!res.ok) throw new Error("Update failed");
      addToast({ title: "Saved", variant: "success" });
    } catch (err: any) {
      addToast({ title: "Update failed", description: err.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("siteforge_demo_user");
    addToast({ title: "Logged out", variant: "success" });
    window.location.href = "/login";
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold">Account settings</h1>
        <p className="text-muted-foreground">Manage your profile and preferences.</p>
      </div>

      <Card className="premium-card">
        <CardHeader>
          <CardTitle className="text-lg">Profile</CardTitle>
          <CardDescription>Update your account details.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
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
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 rounded-lg border border-input bg-background px-3 py-2">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <Input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 bg-transparent border-none outline-none placeholder:text-muted-foreground"
                  />
                </div>
              </div>
            </div>
            <Button type="submit" className="w-auto" disabled={loading}>
              {loading ? "Saving..." : "Save changes"}
            </Button>
          </form>
          {demoMode && (
            <p className="text-[11px] text-muted-foreground mt-3 uppercase tracking-wider">
              Demo mode: changes stored locally.
            </p>
          )}
        </CardContent>
      </Card>

      <Card className="premium-card">
        <CardHeader>
          <CardTitle className="text-lg">Danger zone</CardTitle>
          <CardDescription>Account actions that cannot be undone.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium">Sign out</h3>
              <p className="text-sm text-muted-foreground">End your current session.</p>
            </div>
            <Button variant="destructive" onClick={handleLogout}>
              <LogOut className="h-4 w-4 mr-2" /> Sign out
            </Button>
          </div>
        </CardContent>
      </Card>

      {demoMode && (
        <div className="p-4 rounded-xl border border-input bg-surface/50 text-sm text-muted-foreground">
          Demo mode: account data is stored in localStorage and resets on refresh.
        </div>
      )}
    </div>
  );
}
