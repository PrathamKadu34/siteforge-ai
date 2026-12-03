import { z } from "zod";

/* --------------------------------------------------------------------------
 * Shared primitives
 * ------------------------------------------------------------------------- */

const hexColor = z
  .string()
  .regex(/^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/, {
    message: "Must be a valid hex color (e.g. #0ea5e9 or #0eA)",
  });

const urlOrDataUri = z.string().refine((value) => {
  try {
    const u = new URL(value);
    return u.protocol === "http:" || u.protocol === "https:";
  } catch {
    return false;
  }
}, "Must be a valid http/https URL");

const safeText = z.string().max(500);
const safeLongText = z.string().max(3000);

const baseSectionSchema = z.object({
  id: z.string().min(1),
  type: z.string().min(1),
  enabled: z.boolean().default(true),
  order: z.number().int().min(0).max(1000).default(0),
  padding: z
    .enum(["none", "small", "medium", "large", "xlarge"])
    .default("medium"),
  background: z
    .enum(["none", "primary", "secondary", "dark", "light", "accent"])
    .default("none"),
  alignment: z.enum(["left", "center", "right"]).default("center"),
  heading: safeText.optional(),
  subheading: safeText.optional(),
});

/* --------------------------------------------------------------------------
 * Theme / typography / navigation
 * ------------------------------------------------------------------------- */

export const themeSchema = z.object({
  mode: z.enum(["light", "dark"]).default("dark"),
  primary: hexColor.default("#0ea5e9"),
  secondary: hexColor.default("#64748b"),
  accent: hexColor.default("#f59e0b"),
  background: hexColor.default("#0f172a"),
  surface: hexColor.default("#1e293b"),
  text: hexColor.default("#ffffff"),
  textMuted: hexColor.default("#94a3b8"),
});

export const typographySchema = z.object({
  fontFamily: z
    .enum(["inter", "playfair", "montserrat", "roboto", "lora", "system"])
    .default("inter"),
  headingScale: z.number().min(0.5).max(2).default(1),
  bodyScale: z.number().min(0.5).max(2).default(1),
});

export const linkSchema = z.object({
  label: z.string().min(1).max(100),
  href: z.string().max(500),
});

export const navigationSchema = z.object({
  links: z.array(linkSchema).max(12),
});

export const imageSchema = z.object({
  src: urlOrDataUri,
  alt: z.string().max(200).optional(),
});

/* --------------------------------------------------------------------------
 * Section definitions (allowlisted properties per type)
 * ------------------------------------------------------------------------- */

const navbarSectionSchema = baseSectionSchema.extend({
  type: z.literal("navbar"),
  logo: z
    .object({ text: z.string().max(80), url: z.string().max(500) })
    .optional(),
  links: z.array(linkSchema).max(12),
  cta: linkSchema.optional(),
});

const heroSectionSchema = baseSectionSchema.extend({
  type: z.literal("hero"),
  badge: safeText.optional(),
  heading: z.string().min(1).max(200),
  subheading: z.string().max(500),
  cta: linkSchema.optional(),
  image: imageSchema.optional(),
});

const aboutSectionSchema = baseSectionSchema.extend({
  type: z.literal("about"),
  heading: z.string().max(200).optional(),
  subheading: z.string().max(500).optional(),
  body: safeLongText.optional(),
  image: imageSchema.optional(),
  features: z
    .array(z.object({ title: safeText, desc: safeText }))
    .max(6)
    .optional(),
});

const servicesSectionSchema = baseSectionSchema.extend({
  type: z.literal("services"),
  heading: z.string().max(200).optional(),
  subheading: z.string().max(500).optional(),
  services: z
    .array(
      z.object({
        title: safeText,
        desc: safeText,
        price: z.string().max(60).optional(),
        icon: z.string().max(50).optional(),
      }),
    )
    .max(8),
});

const featuresSectionSchema = baseSectionSchema.extend({
  type: z.literal("features"),
  heading: z.string().max(200).optional(),
  subheading: z.string().max(500).optional(),
  features: z
    .array(
      z.object({ title: safeText, desc: safeText, icon: z.string().max(50).optional() }),
    )
    .max(8),
});

const productsSectionSchema = baseSectionSchema.extend({
  type: z.literal("products"),
  heading: z.string().max(200).optional(),
  subheading: z.string().max(500).optional(),
  products: z
    .array(
      z.object({
        title: safeText,
        desc: safeText,
        price: z.string().max(60).optional(),
        image: imageSchema.optional(),
      }),
    )
    .max(8),
});

const pricingSectionSchema = baseSectionSchema.extend({
  type: z.literal("pricing"),
  heading: z.string().max(200).optional(),
  subheading: z.string().max(500).optional(),
  plans: z
    .array(
      z.object({
        name: safeText,
        price: z.string().max(60),
        description: safeText.optional(),
        features: z.array(safeText).max(10),
        popular: z.boolean().default(false),
        cta: linkSchema.optional(),
      }),
    )
    .max(4),
});

const testimonialsSectionSchema = baseSectionSchema.extend({
  type: z.literal("testimonials"),
  heading: z.string().max(200).optional(),
  subheading: z.string().max(500).optional(),
  testimonials: z
    .array(
      z.object({
        name: safeText,
        role: safeText.optional(),
        rating: z.number().int().min(1).max(5).default(5),
        text: safeLongText,
        avatar: imageSchema.optional(),
      }),
    )
    .max(6),
});

const gallerySectionSchema = baseSectionSchema.extend({
  type: z.literal("gallery"),
  heading: z.string().max(200).optional(),
  subheading: z.string().max(500).optional(),
  images: z.array(imageSchema).max(12),
});

const teamSectionSchema = baseSectionSchema.extend({
  type: z.literal("team"),
  heading: z.string().max(200).optional(),
  subheading: z.string().max(500).optional(),
  members: z
    .array(
      z.object({
        name: safeText,
        role: safeText,
        bio: safeLongText.optional(),
        image: imageSchema.optional(),
        social: z
          .array(z.object({ platform: safeText, url: z.string().max(500) }))
          .max(4)
          .optional(),
      }),
    )
    .max(8),
});

const statisticsSectionSchema = baseSectionSchema.extend({
  type: z.literal("statistics"),
  heading: z.string().max(200).optional(),
  subheading: z.string().max(500).optional(),
  stats: z
    .array(
      z.object({
        label: safeText,
        value: safeText,
        prefix: z.string().max(20).optional(),
        suffix: z.string().max(20).optional(),
      }),
    )
    .max(8),
});

const faqSectionSchema = baseSectionSchema.extend({
  type: z.literal("faq"),
  heading: z.string().max(200).optional(),
  subheading: z.string().max(500).optional(),
  faqs: z
    .array(
      z.object({ question: safeText, answer: safeLongText }),
    )
    .max(10),
});

const contactSectionSchema = baseSectionSchema.extend({
  type: z.literal("contact"),
  heading: z.string().max(200).optional(),
  subheading: z.string().max(500).optional(),
  email: z.string().email().optional(),
  phone: z.string().max(50).optional(),
  address: safeText.optional(),
  whatsapp: z.string().max(50).optional(),
  socialLinks: z
    .array(z.object({ platform: safeText, url: z.string().max(500) }))
    .max(6)
    .optional(),
});

const ctaSectionSchema = baseSectionSchema.extend({
  type: z.literal("cta"),
  heading: z.string().max(200),
  subheading: z.string().max(500).optional(),
  cta: linkSchema,
});

const footerSectionSchema = baseSectionSchema.extend({
  type: z.literal("footer"),
  heading: safeText.optional(),
  subheading: safeText.optional(),
  links: z.array(linkSchema).max(12),
  copyright: z.string().max(200).optional(),
  socialLinks: z
    .array(z.object({ platform: safeText, url: z.string().max(500) }))
    .max(6)
    .optional(),
});

export const sectionSchema = z.discriminatedUnion("type", [
  navbarSectionSchema,
  heroSectionSchema,
  aboutSectionSchema,
  servicesSectionSchema,
  featuresSectionSchema,
  productsSectionSchema,
  pricingSectionSchema,
  testimonialsSectionSchema,
  gallerySectionSchema,
  teamSectionSchema,
  statisticsSectionSchema,
  faqSectionSchema,
  contactSectionSchema,
  ctaSectionSchema,
  footerSectionSchema,
]);

export const websiteSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1).max(120),
  description: z.string().max(600).optional(),
  theme: themeSchema,
  typography: typographySchema,
  navigation: navigationSchema,
  sections: z.array(sectionSchema).min(1).max(25),
  footer: footerSectionSchema,
  seo: z
    .object({
      title: z.string().max(160),
      description: z.string().max(300),
    })
    .optional(),
  version: z.number().int().nonnegative().default(1),
  updatedAt: z.string().datetime().optional(),
});

/* --------------------------------------------------------------------------
 * Types
 * ------------------------------------------------------------------------- */

export type WebsiteDefinition = z.infer<typeof websiteSchema>;
export type Section = z.infer<typeof sectionSchema>;
export type Theme = z.infer<typeof themeSchema>;
export type Typography = z.infer<typeof typographySchema>;
export type SectionType = Section["type"];

export const ALLOWED_SECTION_TYPES: SectionType[] = [
  "navbar",
  "hero",
  "about",
  "services",
  "features",
  "products",
  "pricing",
  "testimonials",
  "gallery",
  "team",
  "statistics",
  "faq",
  "contact",
  "cta",
  "footer",
];

/**
 * Strictly validate and sanitize a website definition returned by the AI
 * (or any untrusted source). Throws ZodError if invalid.
 */
export function validateWebsiteDefinition(input: unknown): WebsiteDefinition {
  return websiteSchema.parse(input);
}

/**
 * Lenient validation that returns a safe partial definition for preview
 * without throwing. Use only for display fallbacks.
 */
export function safeParseWebsiteDefinition(input: unknown) {
  return websiteSchema.safeParse(input);
}
