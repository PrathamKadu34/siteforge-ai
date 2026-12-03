"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Crown, Zap, CreditCard, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { useToast } from "@/components/ui/toast";

export default function SubscriptionPage() {
  const [credits, setCredits] = React.useState(0);
  const [plan, setPlan] = React.useState<{ id: string; name: string }>({ id: "free", name: "Free" });
  const [loading, setLoading] = React.useState(false);
  const { addToast } = useToast();

  const demoMode = typeof process !== "undefined" && process.env.NEXT_PUBLIC_DEMO_MODE === "true";

  const loadUsage = React.useCallback(async () => {
    try {
      const res = await fetch("/api/usage");
      if (!res.ok) throw new Error("Failed to load usage");
      const data = await res.json();
      setCredits(data.credits || 0);
    } catch (err: any) {
      addToast({ title: "Failed to load usage", description: err.message, variant: "destructive" });
    }
  }, [addToast]);

  React.useEffect(() => {
    if (!demoMode) {
      void loadUsage();
    } else {
      setCredits(100);
      setPlan({ id: "free", name: "Free (Demo)" });
    }
  }, [demoMode, loadUsage]);

  const plans = [
    {
      id: "free",
      name: "Free",
      price: "$0",
      features: ["2 generations", "1 project", "Basic templates", "SiteForge branding"],
      cta: "Start free",
    },
    {
      id: "pro",
      name: "Pro",
      price: "$19",
      interval: "/mo",
      features: ["25 generations/mo", "10 projects", "Advanced templates", "No branding", "Code export"],
      cta: "Upgrade to Pro",
      popular: true,
    },
    {
      id: "business",
      name: "Business",
      price: "$49",
      interval: "/mo",
      features: ["100 generations/mo", "Unlimited projects", "Client projects", "Priority processing"],
      cta: "Upgrade to Business",
    },
  ];

  const handleUpgrade = async (id: string) => {
    if (id === "free") {
      addToast({ title: "Already on Free", description: "Upgrade to Pro or Business for more credits.", variant: "default" });
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: id }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Checkout failed");
      // All checkout creation happens server-side; the browser only follows
      // the returned URL. No payment credentials exist in client code.
      window.location.href = data.url;
    } catch (err: any) {
      addToast({ title: "Checkout failed", description: err.message, variant: "destructive" });
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold">Subscription &amp; credits</h1>
        <p className="text-muted-foreground">Manage your plan and AI generation credits.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="flex items-center gap-3">
          <Zap className="h-5 w-5 text-brand" />
          <div>
            <p className="text-sm font-medium">Credits remaining</p>
            <p className="text-xl font-bold">{credits}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Crown className="h-5 w-5 text-muted-foreground" />
          <div>
            <p className="text-sm font-medium">Current plan</p>
            <p className="text-xl font-bold">{plan.name}</p>
          </div>
        </div>
        {demoMode && (
          <div className="flex items-center gap-3">
            <AlertTriangle className="h-5 w-5 text-amber-500" />
            <div>
              <p className="text-sm font-medium text-amber-500">Demo mode</p>
              <p className="text-xs text-muted-foreground">No real billing</p>
            </div>
          </div>
        )}
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {plans.map((p) => (
          <Card key={p.id} className={cn("premium-card p-8 flex flex-col", p.popular && "ring-2 ring-brand")}>
            <CardHeader>
              <div className="flex items-baseline gap-1 mb-2">
                <span className="text-3xl font-bold font-display">{p.price}</span>
                {p.interval && <span className="text-sm text-muted-foreground">{p.interval}</span>}
              </div>
              {p.popular && (
                <span className="text-[10px] px-2 py-0.5 rounded-full border border-brand/50 text-brand uppercase tracking-wider">
                  Most popular
                </span>
              )}
            </CardHeader>
            <CardContent className="space-y-3 mb-4">
              {p.features.map((f, i) => (
                <div key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="text-brand shrink-0 mt-0.5">✓</span> {f}
                </div>
              ))}
            </CardContent>
            <CardFooter>
              <Button
                className="w-full"
                onClick={() => handleUpgrade(p.id)}
                disabled={loading}
              >
                {loading ? "Processing..." : p.cta}
              </Button>
              {p.id === "free" && demoMode && (
                <p className="text-[10px] text-muted-foreground mt-2 text-center uppercase tracking-wider">
                  Demo plan
                </p>
              )}
            </CardFooter>
          </Card>
        ))}
      </div>

      <div className="rounded-xl border border-input bg-surface p-6">
        <h3 className="font-semibold mb-2">About credits</h3>
        <p className="text-sm text-muted-foreground">
          Each AI website generation uses 1 credit. Conversational edits also use credits. Free accounts start with limited credits. Upgrade for more.
        </p>
        <p className="text-sm text-muted-foreground mt-2">
          {demoMode ? "In demo mode, credits are unlimited and no real billing occurs." : "Real payment integration (Razorpay/Stripe) is coming soon."}
        </p>
      </div>
    </div>
  );
}
