import Link from "next/link";
import { ArrowRight, Zap, Monitor, Code, Layers, Check, Shield, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";
import { MarketingNavbar } from "@/components/marketing/Navbar";
import { MarketingFooter } from "@/components/marketing/Footer";

const features = [
  {
    name: "AI Generation",
    description: "Describe your business in plain language and get a complete website in seconds.",
    icon: Zap,
  },
  {
    name: "Conversational Editor",
    description: "Edit your site by chatting with AI — change text, colors, sections, and layout.",
    icon: MessageSquareIcon,
  },
  {
    name: "Responsive by Design",
    description: "Every site looks great on desktop, tablet, and mobile — automatically.",
    icon: Monitor,
  },
  {
    name: "Publish & Export",
    description: "Publish to a public URL or export your full source code as a ZIP archive.",
    icon: Code,
  },
  {
    name: "Professional Templates",
    description: "Restaurant, fitness, coaching, portfolio, agency, salon, real estate, and more.",
    icon: Layers,
  },
  {
    name: "Secure & Owned",
    description: "Your data is yours. Built on Supabase with Row Level Security and ownership policies.",
    icon: Shield,
  },
];

function MessageSquareIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}

const steps = [
  { step: "1", title: "Describe your idea", body: "Tell SiteForge AI what kind of website you need — for a restaurant, gym, coach, or portfolio." },
  { step: "2", title: "AI builds your site", body: "Our generation engine creates a complete website with content, images, and a cohesive design system." },
  { step: "3", title: "Edit & publish", body: "Refine with conversational prompts, then publish to a public URL or export your code." },
];

const templates = [
  { name: "Restaurant", desc: "Menus, testimonials, and WhatsApp contact." },
  { name: "Fitness Gym", desc: "Membership pricing, trainers, and class schedules." },
  { name: "Coaching Institute", desc: "Courses, student success, and enrollment." },
  { name: "Portfolio", desc: "Selected work, client feedback, and contact." },
  { name: "Agency", desc: "Services, pricing plans, and case studies." },
  { name: "SaaS Startup", desc: "Pricing, features, and conversion-focused layout." },
  { name: "Salon", desc: "Services, gallery, and appointment booking." },
  { name: "Real Estate", desc: "Property listings, gallery, and viewing requests." },
];

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-svh">
      <MarketingNavbar />

      {/* Hero */}
      <section className="relative pt-20 pb-24 lg:pt-32 lg:pb-32 overflow-hidden">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 rounded-full border border-input bg-surface px-3 py-1 text-xs font-medium text-muted-foreground mb-6">
              <span className="relative flex h-2 w-2 rounded-full">
                <span className="absolute inset-0 flex items-center justify-center h-full w-full rounded-full bg-brand/20" />
                <span className="relative h-1.5 w-1.5 rounded-full bg-brand" />
              </span>
              Live preview included
            </div>
            <h1 className="text-5xl lg:text-7xl font-display font-bold tracking-tight leading-tight mb-6 text-balance">
              Your Ideas.{" "}
              <span className="relative">
                Beautiful Websites.{" "}
                <span className="absolute -top-1 left-1/2 -translate-x-1/2 h-[0.2em] w-[1.2em] bg-brand/20 rounded-full" />
              </span>
              Powered by AI.
            </h1>
            <p className="text-lg lg:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              Describe your business in plain language and get a professional, responsive website in seconds.
              No design or coding required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="px-8 py-3 text-lg"
                asChild
              >
                <Link href="/register">
                  Start building <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="px-8 py-3 text-lg" asChild>
                <Link href="/features">See how it works</Link>
              </Button>
            </div>
          </div>

          {/* Prompt demo */}
          <div className="bg-surface border border-input rounded-2xl shadow-lg p-6 md:p-8">
            <div className="flex flex-col md:flex-row gap-6 items-end">
              <div className="flex-1 min-w-[280px]">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2 block">
                  Try the AI generator
                </label>
                <div className="relative">
                  <input
                    type="text"
                    defaultValue="A premium fitness gym in Mumbai with black and orange colors"
                    className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand disabled:opacity-50"
                    readOnly
                  />
                  <button className="absolute right-3 top-3 text-xs font-semibold text-brand flex items-center gap-1">
                    Generate <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
                <p className="text-xs text-muted-foreground mt-2">Demo — generates a preview instantly</p>
              </div>
              <div className="hidden md:block w-1/2">
                <div className="aspect-[4/3] rounded-xl border border-input bg-surface/50 flex items-center justify-center text-muted-foreground text-sm">
                  Website preview renders here
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 border-y border-border/50">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-display font-bold tracking-tight mb-4">Everything you need to launch</h2>
            <p className="text-muted-foreground">Professional building blocks for any kind of website.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <div key={f.name} className="premium-card p-6">
                <div className="w-10 h-10 rounded-xl bg-brand/10 flex items-center justify-center text-brand mb-4">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{f.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-display font-bold tracking-tight mb-4">From prompt to published in minutes</h2>
            <p className="text-muted-foreground">No templates to wrestle with. Just describe and go.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((s) => (
              <div key={s.step} className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-brand-foreground font-bold text-sm">
                    {s.step}
                  </div>
                  <h3 className="font-semibold">{s.title}</h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Templates */}
      <section className="py-20 border-y border-border/50 bg-surface/30">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-display font-bold tracking-tight mb-4">Templates for every business</h2>
            <p className="text-muted-foreground">Eight starter templates, each with distinct styling and layouts.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-4">
            {templates.map((t) => (
              <div key={t.name} className="premium-card p-4 flex flex-col gap-2">
                <div className="h-24 rounded-lg border border-input bg-background flex items-center justify-center text-sm text-muted-foreground mb-1">
                  {t.name}
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing preview */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-display font-bold tracking-tight mb-4">Simple, scalable pricing</h2>
            <p className="text-muted-foreground">Start free. Grow into Pro or Business when you're ready.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "Free",
                price: "$0",
                desc: "2 generations · 1 project · SiteForge branding",
                features: ["2 website generations", "1 project", "Basic templates", "Live preview"],
                cta: "Start free",
                popular: false,
              },
              {
                name: "Pro",
                price: "$19",
                interval: "/mo",
                desc: "More credits · Multiple projects · Remove branding · Export",
                features: ["25 generations/mo", "10 projects", "Advanced templates", "No branding", "Code export"],
                cta: "Get Pro",
                popular: true,
              },
              {
                name: "Business",
                price: "$49",
                interval: "/mo",
                desc: "Higher limits · Client projects · Priority processing",
                features: ["100 generations/mo", "Unlimited projects", "Client projects", "Priority processing", "Custom domains (coming soon)"],
                cta: "Get Business",
                popular: false,
              },
            ].map((p) => (
              <div key={p.name} className={cn("premium-card p-8 flex flex-col", p.popular && "ring-2 ring-brand")}>
                {p.popular && <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full text-xs font-bold bg-brand text-brand-foreground">Most popular</div>}
                <h3 className="text-lg font-semibold">{p.name}</h3>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-3xl font-bold font-display">{p.price}</span>
                  <span className="text-sm text-muted-foreground">{p.interval}</span>
                </div>
                <p className="text-sm text-muted-foreground mb-6">{p.desc}</p>
                <ul className="space-y-2 mb-8 flex-1">
                  {p.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                      <Check className="h-3 w-3 text-brand shrink-0 mt-0.5" /> {f}
                    </li>
                  ))}
                </ul>
                <Button className="w-full" asChild>
                  <Link href="/pricing">{p.cta}</Link>
                </Button>
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-muted-foreground mt-8">
            Pro and Business plans marked demo-only until real payment verification is implemented.
          </p>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}
