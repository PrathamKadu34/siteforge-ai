import Link from "next/link";
import { Shield, Mail } from "lucide-react";
import { MarketingNavbar } from "@/components/marketing/Navbar";
import { MarketingFooter } from "@/components/marketing/Footer";

export default function PrivacyPage() {
  return (
    <div className="flex flex-col min-h-svh">
      <MarketingNavbar />
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-4">
          <div className="flex items-center gap-2 mb-6">
            <Shield className="h-5 w-5 text-brand" />
            <h1 className="text-3xl font-display font-bold">Privacy Policy</h1>
          </div>
          <p className="text-sm text-muted-foreground mb-8">
            Last updated: December 2, 2026
          </p>
          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <p>
              SiteForge AI ("we", "us", "our") operates the SiteForge AI website
              and platform. This Privacy Policy describes how we collect, use,
              and protect your information when you use our services.
            </p>
            <h3 className="text-lg font-semibold mt-6 mb-2">1. Information we collect</h3>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Account information: email, full name, and avatar when you register.</li>
              <li>Website content: prompts, generated website definitions, and published sites you create.</li>
              <li>Usage data: interactions with the platform for security and improvement.</li>
            </ul>
            <h3 className="text-lg font-semibold mt-6 mb-2">2. How we use your information</h3>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>To provide and operate the website builder.</li>
              <li>To generate websites using AI (your prompts are sent to the AI provider).</li>
              <li>To authenticate and secure your account.</li>
            </ul>
            <h3 className="text-lg font-semibold mt-6 mb-2">3. AI provider</h3>
            <p>
              Website generation uses Google Gemini. Prompts you submit are sent to
              Google's API for processing. Do not submit sensitive personal data in prompts.
            </p>
            <h3 className="text-lg font-semibold mt-6 mb-2">4. Your rights</h3>
            <p>
              You may access, edit, export, or delete your projects and account at any
              time from the dashboard. Published sites can be unpublished.
            </p>
            <h3 className="text-lg font-semibold mt-6 mb-2">5. Contact</h3>
            <p>
              Questions about this policy? Contact us at{" "}
              <a href="mailto:privacy@siteforge.example" className="text-brand hover:underline">
                privacy@siteforge.example
              </a>
              .
            </p>
          </div>
          <div className="mt-12 p-6 rounded-xl border border-input bg-surface">
            <p className="text-sm text-muted-foreground">
              This is a demo privacy policy. Replace with your own legal text before production use.
            </p>
          </div>
        </div>
      </section>
      <MarketingFooter />
    </div>
  );
}
