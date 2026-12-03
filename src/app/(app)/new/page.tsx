"use client";

import * as React from "react";
import Link from "next/link";
import { useToast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap, ArrowRight, Watch, Zap as ZapIcon } from "lucide-react";

const promptExamples = [
  "Create a premium website for a fitness gym in Mumbai. Use black and orange colors. Include trainers, membership pricing, testimonials, services and a WhatsApp contact button.",
  "Build a modern restaurant website for an Italian bistro in Delhi. Include menu, reservation form, gallery, and location.",
  "Design a coaching institute website for JEE/NEET prep. Include courses, faculty, testimonials, and enrollment form.",
  "Create a portfolio website for a freelance product designer. Showcase selected work, skills, and contact form.",
];

export default function NewProjectPage() {
  const [prompt, setPrompt] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [generating, setGenerating] = React.useState(false);
  const { addToast } = useToast();

  const demoMode = typeof process !== "undefined" && process.env.NEXT_PUBLIC_DEMO_MODE === "true";

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    setLoading(true);
    setGenerating(true);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");

      // Redirect to editor with the new project id (demo mode creates immediately)
      if (demoMode) {
        // Create project server-side then redirect
        const createRes = await fetch("/api/projects", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: data.definition.name,
            website_schema: JSON.stringify(data.definition),
          }),
        });
        if (!createRes.ok) throw new Error("Failed to save project");
        const proj = await createRes.json();
        addToast({
          title: "Website generated",
          description: data.demo ? "Created with demo AI (no Gemini key)." : "Generated with Gemini.",
          variant: "success",
        });
        window.location.href = `/editor/${proj.project.id}`;
      } else {
        addToast({
          title: "Generation complete",
          description: "Your website is ready. Opening the editor.",
          variant: "success",
        });
        // In real mode the project is created server-side by /api/generate
        window.location.href = `/dashboard`;
      }
    } catch (err: any) {
      addToast({ title: "Generation failed", description: err.message, variant: "destructive" });
    } finally {
      setLoading(false);
      setGenerating(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold mb-2">Create a new project</h1>
        <p className="text-muted-foreground">
          Describe the website you want and SiteForge AI will build it for you.
        </p>
      </div>

      <Card className="premium-card">
        <CardHeader>
          <CardTitle className="text-lg">Describe your website</CardTitle>
          <CardDescription>
            Be as specific as you like — mention business type, colors, sections, and features.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleGenerate} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">What should the website be about?</label>
              <Textarea
                rows={5}
                placeholder="e.g. A premium website for a fitness gym in Mumbai. Use black and orange colors..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="w-full"
              />
              <p className="text-xs text-muted-foreground">
                {prompt.length}/2000 characters
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mb-2">
              <span className="text-xs text-muted-foreground">Try one of these:</span>
              {promptExamples.map((ex, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setPrompt(ex)}
                  className="text-xs text-muted-foreground hover:text-brand py-1.5 px-3 rounded-md border border-current/20 transition-colors"
                >
                  {ex.length > 60 ? ex.slice(0, 60) + "…" : ex}
                </button>
              ))}
            </div>

            <Button type="submit" className="w-full py-4" disabled={loading || !prompt.trim()}>
              {generating ? (
                <>
                  <Watch className="h-4 w-4 mr-2 animate-spin" />
                  Generating your website...
                </>
              ) : (
                <>
                  <Zap className="h-4 w-4 mr-2" /> Generate website
                </>
              )}
            </Button>
          </form>
        </CardContent>
        {demoMode && (
          <CardFooter className="pt-4">
            <p className="text-[11px] text-muted-foreground uppercase tracking-wider">
              Demo mode: uses predefined templates instead of Gemini.
            </p>
          </CardFooter>
        )}
      </Card>

      {demoMode && (
        <div className="mt-8 p-4 rounded-xl border border-input bg-surface/50 text-sm text-muted-foreground">
          <p className="mb-2">How demo mode works:</p>
          <ul className="list-disc list-inside space-y-1 text-xs">
            <li>AI generation returns a predefined template matched to your keywords.</li>
            <li>Projects are stored in browser memory and reset on refresh.</li>
            <li>To use real AI, set GEMINI_API_KEY and Supabase credentials in .env.local and disable DEMO_MODE.</li>
          </ul>
        </div>
      )}
    </div>
  );
}
