import { PaymentProvider, type CheckoutInput, type CheckoutSession, type VerifyInput, type VerifyResult } from "./provider";

/**
 * Demo payment provider. Simulates a checkout flow without charging money.
 * Clearly marked as demo so users are never misled into thinking a real
 * payment occurred. Swap this for Stripe/Razorpay via the provider factory.
 */
export class DemoPaymentProvider extends PaymentProvider {
  readonly name = "demo";
  readonly demo = true;

  async createCheckout(input: CheckoutInput): Promise<CheckoutSession> {
    if (input.plan === "free") {
      throw new Error("The free plan does not require checkout");
    }
    const sessionId = `demo_cs_${crypto.randomUUID()}`;
    // The demo checkout route renders a confirmation page; no real gateway.
    const url = `/checkout/demo?session=${encodeURIComponent(sessionId)}&plan=${input.plan}`;
    return { url, sessionId, demo: true };
  }

  async verifyPayment(input: VerifyInput): Promise<VerifyResult> {
    // In demo mode any well-formed session is treated as paid.
    const plan = (input.providerSessionId.includes("business")
      ? "business"
      : "pro") as "pro" | "business";
    return {
      paid: true,
      plan,
      creditsGranted: plan === "business" ? 100 : 25,
      demo: true,
    } as VerifyResult;
  }
}
