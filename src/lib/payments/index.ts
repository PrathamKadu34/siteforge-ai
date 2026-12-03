import { PaymentProvider } from "./provider";
import { DemoPaymentProvider } from "./demo";

/**
 * Resolve the active payment provider.
 * Real Stripe/Razorpay providers can be wired in here based on env vars,
 * e.g. STRIPE_SECRET_KEY or RAZORPAY_KEY_SECRET. Until those are configured
 * and verified, the demo provider is used and every checkout is marked demo.
 */
export function getPaymentProvider(): PaymentProvider {
  return new DemoPaymentProvider();
}
