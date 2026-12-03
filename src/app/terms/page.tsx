import Link from "next/link";
import { FileText, Mail } from "lucide-react";
import { MarketingNavbar } from "@/components/marketing/Navbar";
import { MarketingFooter } from "@/components/marketing/Footer";

export default function TermsPage() {
  return (
    <div className="flex flex-col min-h-svh">
      <MarketingNavbar />
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-4">
          <div className="flex items-center gap-2 mb-6">
            <FileText className="h-5 w-5 text-brand" />
            <h1 className="text-3xl font-display font-bold">Terms of Service</h1>
          </div>
          <p className="text-sm text-muted-foreground mb-8">
            Last updated: December 2, 2026
          </p>
          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <p>
              Welcome to SiteForge AI. These Terms of Service govern your use of our
              platform. By creating an account or using the service, you agree to these terms.
            </p>
            <h3 className="text-lg font-semibold mt-6 mb-2">1. Eligibility</h3>
            <p>You must be at least 13 years old to use SiteForge AI.</p>
            <h3 className="text-lg font-semibold mt-6 mb-2">2. Accounts</h3>
            <p>
              You are responsible for maintaining the confidentiality of your account
              credentials and for all activity under your account.
            </p>
            <h3 className="text-lg font-semibold mt-6 mb-2">3. AI-generated content</h3>
            <p>
              Websites are generated using AI. You are responsible for reviewing
              generated content before publishing. We do not guarantee accuracy or
              suitability of AI-generated content.
            </p>
            <h3 className="text-lg font-semibold mt-6 mb-2">4. Acceptable use</h3>
            <p>
              You may not use SiteForge AI to generate illegal, harmful, or
              infringing content, or to submit malicious scripts or code.
            </p>
            <h3 className="text-lg font-semibold mt-6 mb-2">5. Subscriptions</h3>
            <p>
              Plans are currently demo-only. No recurring charges are applied until
              real payment integration is enabled. You will be notified before any
              billing begins.
            </p>
            <h3 className="text-lg font-semibold mt-6 mb-2">6. Termination</h3>
            <p>
              We may suspend or terminate accounts that violate these terms.
            </p>
            <h3 className="text-lg font-semibold mt-6 mb-2">7. Contact</h3>
            <p>
              Contact us at{" "}
              <a href="mailto:legal@siteforge.example" className="text-brand hover:underline">
                legal@siteforge.example
              </a>
              .
            </p>
          </div>
          <div className="mt-12 p-6 rounded-xl border border-input bg-surface">
            <p className="text-sm text-muted-foreground">
              This is a demo terms of service. Replace with your own legal text before production use.
            </p>
          </div>
        </div>
      </section>
      <MarketingFooter />
    </div>
  );
}
