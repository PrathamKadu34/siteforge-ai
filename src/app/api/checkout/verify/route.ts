import { NextResponse } from "next/server";
import { z } from "zod";
import { getPaymentProvider } from "@/lib/payments";
import { addCredits, DEMO_USER_ID } from "@/lib/demo/storage";

const verifySchema = z.object({
  sessionId: z.string().min(1),
});

/**
 * Verifies a payment session server-side and (in demo mode) grants credits.
 * Real providers must verify webhooks/session signatures here before
 * granting anything — never trust client-supplied payment status.
 */
export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const parsed = verifySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid session" }, { status: 400 });
  }

  const provider = getPaymentProvider();
  const result = await provider.verifyPayment({
    providerSessionId: parsed.data.sessionId,
    userId: DEMO_USER_ID,
  });

  if (!result.paid) {
    return NextResponse.json({ error: "Payment not verified" }, { status: 402 });
  }

  let credits = result.creditsGranted;
  if (process.env.DEMO_MODE === "true") {
    credits = addCredits(DEMO_USER_ID, result.creditsGranted).credits;
  }

  return NextResponse.json({
    ok: true,
    plan: result.plan,
    credits,
    demo: provider.demo,
  });
}
