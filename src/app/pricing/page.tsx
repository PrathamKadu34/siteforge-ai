import Link from "next/link";
import { Crown, Zap, Rocket, Zap as ZapIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";
import { MarketingNavbar } from "@/components/marketing/Navbar";
import { MarketingFooter } from "@/components/marketing/Footer";

export default function PricingPage() {
  const plans = [
    {
      id: "free",
      name: "Free",
      price: "$0",
      desc: "Get started with AI website generation.",
      features: [
        "2 website generations",
        "1 project",
        "Basic templates",
        "Live preview",
        "SiteForge branding",
      ],
      cta: "Start free",
      href: "/register",
      popular: false,
      demo: true,
    },
    {
      id: "pro",
      name: "Pro",
      price: "$19",
      interval: "/mo",
      desc: "For growing sites and professionals.",
      features: [
        "25 generations/month",
        "10 projects",
        "Advanced templates",
        "Remove SiteForge branding",
        "Code export (ZIP)",
        "Priority support",
      ],
      cta: "Get Pro",
      href: "/subscription",
      popular: true,
      demo: true,
    },
    {
      id: "business",
      name: "Business",
      price: "$49",
      interval: "/mo",
      desc: "For teams and client work.",
      features: [
        "100 generations/month",
        "Unlimited projects",
        "Client projects",
        "Advanced customization",
        "Priority processing",
        "Custom domains (coming soon)",
      ],
      cta: "Get Business",
      href: "/subscription",
      popular: false,
      demo: true,
    },
  ];

  return (
    <div className="flex flex-col min-h-svh">
      <MarketingNavbar />
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-6xl font-display font-bold tracking-tight leading-tight mb-6">
              Simple, scalable pricing
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Start for free. Upgrade when you need more generations, projects, and export.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((p) => (
              <div key={p.id} className={cn("premium-card p-8 relative flex flex-col", p.popular && "ring-2 ring-brand z-10")}>
                {p.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs font-bold bg-brand text-brand-foreground uppercase tracking-wider">
                    Most popular
                  </div>
                )}
                <h3 className="text-lg font-semibold">{p.name}</h3>
                <div className="flex items-baseline gap-1 mb-1">
                  <span className="text-4xl font-bold font-display">{p.price}</span>
                  {p.interval && <span className="text-sm text-muted-foreground">{p.interval}</span>}
                </div>
                <p className="text-sm text-muted-foreground mb-6">{p.desc}</p>
                <ul className="space-y-3 mb-8 flex-1 text-sm">
                  {p.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2 text-muted-foreground">
                      <span className="text-brand shrink-0 mt-0.5">✓</span> {f}
                    </li>
                  ))}
                </ul>
                <Button className="w-full" asChild>
                  <Link href={p.href}>{p.cta}</Link>
                </Button>
                {p.demo && (
                  <p className="text-[10px] text-muted-foreground mt-3 text-center uppercase tracking-wider">
                    Demo plan — real payments coming soon
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 border-y border-border/50">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-display font-bold mb-4">Credits system</h2>
              <p className="text-muted-foreground mb-6">
                Every AI generation uses credits. Free accounts start with enough for 2 generations. Earn or purchase more as you grow.
              </p>
              <h3 className="text-lg font-semibold mb-2">What costs credits?</h3>
              <ul className="space-y-2 text-sm text-muted-foreground mb-8">
                <li>AI website generation: 1 credit</li>
                <li>AI conversational edit: 1 credit</li>
                <li>Code export: 2 credits (Pro+)</li>
              </ul>
            </div>
            <div className="premium-card p-8">
              <h3 className="font-semibold mb-2">Frequently asked</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm font-medium mb-1">Can I change plans later?</p>
                  <p className="text-xs text-muted-foreground">Yes. Upgrades take effect immediately; downgrades at the end of your billing period.</p>
                </div>
                <div>
                  <p className="text-sm font-medium mb-1">Do I own my website?</p>
                  <p className="text-xs text-muted-foreground">Yes. You own the content and can export the full source code anytime (Pro+).</p>
                </div>
                <div>
                  <p className="text-sm font-medium mb-1">Is this real payment?</p>
                  <p className="text-xs text-muted-foreground">Plans are currently marked demo-only. Real Razorpay/Stripe integration is coming soon.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <MarketingFooter />
    </div>
  );
}
