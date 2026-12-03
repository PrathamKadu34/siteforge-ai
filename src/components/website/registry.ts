"use client";

import { SectionType } from "@/lib/schemas/website";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { About } from "./About";
import { Services } from "./Services";
import { Features } from "./Features";
import { Products } from "./Products";
import { Pricing } from "./Pricing";
import { Testimonials } from "./Testimonials";
import { Gallery } from "./Gallery";
import { Team } from "./Team";
import { Statistics } from "./Statistics";
import { FAQ } from "./FAQ";
import { Contact } from "./Contact";
import { CTA } from "./CTA";
import { Footer } from "./Footer";

export interface RenderSectionProps {
  section: any;
  theme: any;
  typography: any;
}

/**
 * Allowlisted component registry. Only section types present here can be
 * rendered. AI-generated sections not in this list are skipped, which is the
 * primary defense against rendering unexpected/untrusted components.
 */
export const componentRegistry: Record<SectionType, React.ComponentType<RenderSectionProps>> = {
  navbar: Navbar,
  hero: Hero,
  about: About,
  services: Services,
  features: Features,
  products: Products,
  pricing: Pricing,
  testimonials: Testimonials,
  gallery: Gallery,
  team: Team,
  statistics: Statistics,
  faq: FAQ,
  contact: Contact,
  cta: CTA,
  footer: Footer,
};

export const ALLOWED_SECTION_TYPES: SectionType[] = Object.keys(
  componentRegistry,
) as SectionType[];

export function isAllowedSectionType(type: string): type is SectionType {
  return ALLOWED_SECTION_TYPES.includes(type as SectionType);
}
