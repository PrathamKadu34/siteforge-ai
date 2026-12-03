import Link from "next/link";
import { Zap, MessageSquare, Monitor, Code, Layers, Shield, Rocket, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";
import { MarketingNavbar } from "@/components/marketing/Navbar";
import { MarketingFooter } from "@/components/marketing/Footer";

export default function FeaturesPage() {
  const features = [
    {
      icon: Zap,
      title: "Prompt-to-website AI",
      body: "Describe your business in natural language and get a complete, responsive website generated in seconds.",
    },
    {
      icon: MessageSquare,
      title: "Conversational editor",
      body: "Modify your site by chatting with the AI — change colors, text, sections, and layout without touching code.",
    },
    {
      icon: Monitor,
      title: "Responsive previews",
      body: "Preview your site on desktop, tablet, and mobile directly inside the editor.",
    },
    {
      icon: Code,
      title: "Export source code",
      body: "Download your website as HTML/CSS/JS in a ZIP archive. Pro plan and above.",
    },
    {
      icon: Layers,
      title: "Professional templates",
      body: "Restaurant, fitness, coaching, portfolio, agency, SaaS, salon, and real estate templates.",
    },
    {
      icon: Shield,
      title: "Secure by default",
      body: "Supabase authentication, Row Level Security, and ownership policies protect your projects.",
    },
  ];

  return (
    <div className="flex flex-col min-h-svh">
      <MarketingNavbar />
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-6xl font-display font-bold tracking-tight leading-tight mb-6">
              Built for modern businesses
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Everything you need to go from an idea to a live, professional website — no designers, no developers.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((f) => (
              <div key={f.title} className="premium-card p-8">
                <div className="w-12 h-12 rounded-xl bg-brand/10 flex items-center justify-center text-brand mb-6">
                  <f.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{f.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 border-y border-border/50 bg-surface/30">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="text-3xl font-display font-bold mb-6">Who it's for</h2>
          <p className="text-muted-foreground mb-10">SiteForge AI works great for:</p>
          <div className="grid md:grid-cols-3 gap-4 text-left">
            {["Small businesses", "Restaurants", "Coaching institutes", "Freelancers", "Personal brands", "Portfolios", "Salons", "Fitness trainers", "Startups"].map((t) => (
              <div key={t} className="flex items-center gap-2">
                <Rocket className="h-4 w-4 text-brand shrink-0" />
                <span className="text-sm">{t}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-24 text-center">
        <h2 className="text-3xl font-display font-bold mb-6">Ready to build?</h2>
        <p className="text-muted-foreground mb-8">Join thousands of creators launching sites with SiteForge AI.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="px-8 py-3" asChild>
            <Link href="/register">Start building free</Link>
          </Button>
          <Button size="lg" variant="outline" className="px-8 py-3" asChild>
            <Link href="/pricing">View pricing</Link>
          </Button>
        </div>
      </div>
      <MarketingFooter />
    </div>
  );
}
