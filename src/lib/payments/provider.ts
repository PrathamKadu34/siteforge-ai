/**
 * Payment provider abstraction.
 *
 * Real providers (Razorpay, Stripe) can be added by implementing this
 * interface. The app never embeds payment credentials in browser code —
 * all checkout creation and verification happens server-side.
 */

export type PlanId = "free" | "pro" | "business";

export interface CheckoutSession {
  /** URL the browser should be redirected to (or a demo confirmation URL). */
  url: string;
  /** Provider-specific session/order identifier. */
  sessionId: string;
  /** True when this is a demo checkout (no real money changes hands). */
  demo: boolean;
}

export interface CheckoutInput {
  plan: PlanId;
  userId: string;
  userEmail: string;
  successUrl: string;
  cancelUrl: string;
}

export interface VerifyInput {
  providerSessionId: string;
  userId: string;
}

export interface VerifyResult {
  paid: boolean;
  plan: PlanId;
  creditsGranted: number;
}

export abstract class PaymentProvider {
  abstract readonly name: string;
  abstract readonly demo: boolean;
  abstract createCheckout(input: CheckoutInput): Promise<CheckoutSession>;
  abstract verifyPayment(input: VerifyInput): Promise<VerifyResult>;
}

export class PaymentProviderError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "PaymentProviderError";
  }
}
