import { NextResponse } from "next/server";
import { z } from "zod";
import { getPaymentProvider } from "@/lib/payments";
import { DEMO_USER_ID } from "@/lib/demo/storage";

const checkoutSchema = z.object({
  plan: z.enum(["pro", "business"]),
});

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const parsed = checkoutSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid plan" }, { status: 400 });
  }

  const demoMode = process.env.DEMO_MODE === "true";
  const appUrl = process.env.APP_URL || new URL(request.url).origin;

  const provider = getPaymentProvider();
  const session = await provider.createCheckout({
    plan: parsed.data.plan,
    userId: DEMO_USER_ID,
    userEmail: "demo@example.com",
    successUrl: `${appUrl}/checkout/demo?status=success`,
    cancelUrl: `${appUrl}/subscription?status=canceled`,
  });

  return NextResponse.json({ ...session, demo: demoMode || session.demo });
}
