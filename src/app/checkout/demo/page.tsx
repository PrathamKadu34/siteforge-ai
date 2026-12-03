"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle, CheckCircle } from "lucide-react";
import { useToast } from "@/components/ui/toast";

function DemoCheckoutContent() {
  const params = useSearchParams();
  const session = params.get("session");
  const { addToast } = useToast();
  const [status, setStatus] = React.useState<"pending" | "done" | "error">("pending");

  React.useEffect(() => {
    if (!session) {
      setStatus("error");
      return;
    }
    fetch("/api/checkout/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId: session }),
    })
      .then((r) => r.json())
      .then((data) => {
        if (data.ok) {
          setStatus("done");
          addToast({ title: "Plan activated (demo)", variant: "success" });
        } else {
          setStatus("error");
        }
      })
      .catch(() => setStatus("error"));
  }, [session, addToast]);

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl">Demo Checkout</CardTitle>
        <CardDescription>No real payment is processed.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-6">
        {status === "pending" && (
          <p className="text-sm text-muted-foreground">Confirming your demo upgrade...</p>
        )}
        {status === "done" && (
          <>
            <CheckCircle className="h-12 w-12 text-brand" />
            <div className="text-center">
              <p className="font-semibold">Upgrade activated</p>
              <p className="text-sm text-muted-foreground mt-1">
                Credits have been added to your demo account. This was a simulated payment.
              </p>
            </div>
            <Button asChild>
              <Link href="/subscription">Back to subscription</Link>
            </Button>
          </>
        )}
        {status === "error" && (
          <>
            <AlertTriangle className="h-12 w-12 text-destructive" />
            <p className="text-sm text-muted-foreground">
              The demo checkout could not be completed.
            </p>
            <Button asChild>
              <Link href="/subscription">Back to subscription</Link>
            </Button>
          </>
        )}
        <div className="w-full rounded-lg border border-amber-500/30 bg-amber-500/5 p-3 text-xs text-amber-500/90">
          This is a demo payment flow. Real Stripe/Razorpay integration is not yet enabled.
        </div>
      </CardContent>
    </Card>
  );
}

export default function DemoCheckoutPage() {
  return (
    <div className="flex min-h-svh items-center justify-center bg-surface px-4">
      <React.Suspense fallback={<p className="text-sm text-muted-foreground">Loading checkout...</p>}>
        <DemoCheckoutContent />
      </React.Suspense>
    </div>
  );
}
