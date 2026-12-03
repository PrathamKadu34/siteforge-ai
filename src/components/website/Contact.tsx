"use client";

import * as React from "react";
import { SectionWrapper } from "./SectionWrapper";

interface ContactProps {
  section: {
    heading?: string;
    subheading?: string;
    email?: string;
    phone?: string;
    address?: string;
    whatsapp?: string;
    socialLinks?: Array<{ platform: string; url: string }>;
  };
  theme: any;
}

export const Contact = React.forwardRef<HTMLDivElement, ContactProps>(
  ({ section, theme, ...props }, ref) => (
    <SectionWrapper section={section} theme={theme} {...props}>
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          {section.subheading && (
            <p className="text-sm font-semibold text-brand uppercase tracking-wider mb-3">
              {section.subheading}
            </p>
          )}
          {section.heading && (
            <h2 className="text-3xl font-display font-bold mb-4 leading-tight">
              {section.heading}
            </h2>
          )}
        </div>
        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-6">
            {section.email && (
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-brand/10 flex items-center justify-center text-brand shrink-0">
                  ✉
                </div>
                <div>
                  <p className="font-semibold">Email</p>
                  <a href={`mailto:${section.email}`} className="text-muted-foreground hover:text-brand transition-colors">
                    {section.email}
                  </a>
                </div>
              </div>
            )}
            {section.phone && (
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-brand/10 flex items-center justify-center text-brand shrink-0">
                  ☎
                </div>
                <div>
                  <p className="font-semibold">Phone</p>
                  <a href={`tel:${section.phone}`} className="text-muted-foreground hover:text-brand transition-colors">
                    {section.phone}
                  </a>
                </div>
              </div>
            )}
            {section.whatsapp && (
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-brand/10 flex items-center justify-center text-brand shrink-0">
                  💬
                </div>
                <div>
                  <p className="font-semibold">WhatsApp</p>
                  <a
                    href={`https://wa.me/${section.whatsapp.replace(/\D/g, "")}`}
                    className="text-brand font-medium hover:underline"
                  >
                    {section.whatsapp}
                  </a>
                </div>
              </div>
            )}
            {section.address && (
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-brand/10 flex items-center justify-center text-brand shrink-0">
                  📍
                </div>
                <div>
                  <p className="font-semibold">Address</p>
                  <p className="text-muted-foreground">{section.address}</p>
                </div>
              </div>
            )}
          </div>
          <div className="bg-surface rounded-2xl border border-input p-8">
            <h4 className="font-semibold mb-6">Send us a message</h4>
            <form
              action="#"
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
              }}
            >
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Name"
                  className="rounded-lg border border-input bg-background px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand"
                />
                <input
                  type="email"
                  placeholder="Email"
                  className="rounded-lg border border-input bg-background px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand"
                />
              </div>
              <textarea
                rows={4}
                placeholder="Message"
                className="w-full rounded-lg border border-input bg-background px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-lg bg-brand text-brand-foreground text-sm font-semibold hover:brightness-110 transition-colors"
              >
                Send message
              </button>
            </form>
          </div>
        </div>
        {section.socialLinks && section.socialLinks.length > 0 && (
          <div className="mt-12 flex justify-center gap-4">
            {section.socialLinks.map((s, i) => (
              <a
                key={i}
                href={s.url}
                className="w-10 h-10 rounded-full border border-current/30 flex items-center justify-center text-muted-foreground hover:text-brand transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                {s.platform.charAt(0).toUpperCase()}
              </a>
            ))}
          </div>
        )}
      </div>
    </SectionWrapper>
  ),
);
Contact.displayName = "Contact";
