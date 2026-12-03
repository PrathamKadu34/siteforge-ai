import { v4 as uuidv4 } from "uuid";
import {
  validateWebsiteDefinition,
  type WebsiteDefinition,
  type Section,
} from "@/lib/schemas/website";
import { AIProvider, type AIResult, type GenerateOptions } from "@/lib/ai/provider";

const now = () => new Date().toISOString();

const baseTheme = {
  mode: "dark" as const,
  primary: "#0ea5e9",
  secondary: "#64748b",
  accent: "#f59e0b",
  background: "#0f172a",
  surface: "#1e293b",
  text: "#ffffff",
  textMuted: "#94a3b8",
};

const baseTypography = {
  fontFamily: "inter" as const,
  headingScale: 1,
  bodyScale: 1,
};

const placeholder = (query: string) =>
  `https://images.unsplash.com/photo-1500000000000-000000000000?q=80&w=800&auto=format&fit=crop&${query}`;

function makeDefinition(
  name: string,
  description: string,
  theme: Record<string, unknown>,
  sections: Section[],
  footer: Section,
): WebsiteDefinition {
  const def: WebsiteDefinition = {
    id: uuidv4(),
    name,
    description,
    theme: theme as any,
    typography: baseTypography,
    navigation: { links: [] },
    sections,
    footer: footer as any,
    seo: { title: name, description },
    version: 1,
    updatedAt: now(),
  };
  return validateWebsiteDefinition(def);
}

function navbarSection(logoText: string): Section {
  return {
    id: uuidv4(),
    type: "navbar",
    enabled: true,
    order: 0,
    padding: "small",
    background: "none",
    alignment: "left",
    logo: { text: logoText, url: "/" },
    links: [
      { label: "Home", href: "#" },
      { label: "About", href: "#about" },
      { label: "Services", href: "#services" },
      { label: "Contact", href: "#contact" },
    ],
    cta: { label: "Get Started", href: "#contact" },
  } as Section;
}

function footerSection(): Section {
  return {
    id: uuidv4(),
    type: "footer",
    enabled: true,
    order: 999,
    padding: "large",
    background: "dark",
    alignment: "center",
    heading: "SiteForge AI",
    subheading: "Built with AI. Published in seconds.",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
      { label: "Contact", href: "#contact" },
    ],
    copyright: "© 2026 SiteForge AI. Demo site.",
    socialLinks: [],
  } as Section;
}

export class MockProvider extends AIProvider {
  name = "demo-mock";

  async generateWebsite(prompt: string, options?: GenerateOptions): Promise<AIResult> {
    // Simulate generation latency.
    await new Promise((resolve) => setTimeout(resolve, 1200));
    const lower = prompt.toLowerCase();

    if (lower.includes("restaurant") || lower.includes("food") || lower.includes("cafe")) {
      return { definition: restaurantDemo(), demo: true, model: "demo-mock" };
    }
    if (
      lower.includes("gym") ||
      lower.includes("fitness") ||
      lower.includes("workout") ||
      lower.includes("trainer")
    ) {
      return { definition: fitnessDemo(), demo: true, model: "demo-mock" };
    }
    if (
      lower.includes("coach") ||
      lower.includes("institute") ||
      lower.includes("course") ||
      lower.includes("training")
    ) {
      return { definition: coachingDemo(), demo: true, model: "demo-mock" };
    }
    if (
      lower.includes("portfolio") ||
      lower.includes("personal brand") ||
      lower.includes("creator")
    ) {
      return { definition: portfolioDemo(), demo: true, model: "demo-mock" };
    }
    if (lower.includes("agency") || lower.includes("startup") || lower.includes("saas")) {
      return { definition: agencyDemo(), demo: true, model: "demo-mock" };
    }
    if (lower.includes("salon") || lower.includes("beauty") || lower.includes("spa")) {
      return { definition: salonDemo(), demo: true, model: "demo-mock" };
    }
    if (lower.includes("real estate") || lower.includes("property") || lower.includes("realtor")) {
      return { definition: realEstateDemo(), demo: true, model: "demo-mock" };
    }
    return { definition: agencyDemo(), demo: true, model: "demo-mock" };
  }

  async editWebsite(
    current: WebsiteDefinition,
    instruction: string,
    options?: GenerateOptions,
  ): Promise<AIResult> {
    await new Promise((resolve) => setTimeout(resolve, 800));
    const lower = instruction.toLowerCase();
    const definition = JSON.parse(JSON.stringify(current)) as WebsiteDefinition;
    definition.version = (definition.version || 1) + 1;
    definition.updatedAt = now();

    if (lower.includes("color") || lower.includes("background") || lower.includes("theme")) {
      const t = definition.theme;
      if (t.primary === "#0ea5e9") {
        t.primary = "#f59e0b";
        t.accent = "#0ea5e9";
      } else {
        t.primary = "#0ea5e9";
        t.accent = "#f59e0b";
      }
    }
    if (lower.includes("pricing")) {
      const hasPricing = definition.sections.some((s) => s.type === "pricing");
      if (!hasPricing) {
        const pricingSection: Section = {
          id: uuidv4(),
          type: "pricing",
          enabled: true,
          order: definition.sections.length,
          padding: "large",
          background: "secondary",
          alignment: "center",
          heading: "Simple Pricing",
          subheading: "Choose the plan that works for you",
          plans: [
            {
              name: "Starter",
              price: "$49/mo",
              description: "Perfect for getting started",
              features: ["Up to 3 projects", "Basic templates", "Community support"],
              popular: false,
              cta: { label: "Get Started", href: "#pricing" },
            },
            {
              name: "Pro",
              price: "$99/mo",
              description: "For growing businesses",
              features: ["Unlimited projects", "Advanced templates", "Priority support", "Export code"],
              popular: true,
              cta: { label: "Choose Pro", href: "#pricing" },
            },
          ],
        };
        definition.sections.splice(definition.sections.length - 1, 0, pricingSection);
      }
    }
    if (lower.includes("modern") || lower.includes("hero")) {
      const hero = definition.sections.find((s) => s.type === "hero");
      if (hero) {
        hero.heading = "Welcome to our modern experience";
        hero.alignment = "center";
      }
    }
    return { definition, demo: true, model: "demo-mock" };
  }
}

/* --------------------------------------------------------------------------
 * Demo definitions
 * ------------------------------------------------------------------------- */

function restaurantDemo(): WebsiteDefinition {
  return makeDefinition(
    "Mumbai Spice - Indian Restaurant",
    "Authentic Indian cuisine in the heart of Mumbai.",
    baseTheme,
    [
      navbarSection("Mumbai Spice"),
      {
        id: uuidv4(),
        type: "hero",
        enabled: true,
        order: 1,
        padding: "xlarge",
        background: "dark",
        alignment: "center",
        heading: "Authentic Flavors of Mumbai",
        subheading:
          "Experience the rich taste of traditional Indian cuisine crafted with love and served with warmth.",
        cta: { label: "View Menu", href: "#menu" },
        image: { src: placeholder("restaurant"), alt: "Indian cuisine" },
      } as Section,
      {
        id: uuidv4(),
        type: "about",
        enabled: true,
        order: 2,
        padding: "large",
        background: "secondary",
        alignment: "left",
        heading: "Our Story",
        subheading: "Serving Mumbai since 2010",
        body:
          "Mumbai Spice brings the vibrant street food culture of Mumbai to your table. Every dish is prepared using fresh ingredients and traditional recipes passed down through generations.",
        image: { src: placeholder("restaurant&seed=2"), alt: "Restaurant interior" },
        features: [
          { title: "Authentic Recipes", desc: "Traditional flavors from across India" },
          { title: "Fresh Ingredients", desc: "Locally sourced, daily fresh produce" },
          { title: "Warm Hospitality", desc: "Treat every guest like family" },
        ],
      } as Section,
      {
        id: uuidv4(),
        type: "services",
        enabled: true,
        order: 3,
        padding: "large",
        background: "none",
        alignment: "center",
        heading: "Our Specialties",
        subheading: "Chef's recommendations",
        services: [
          { title: "Butter Chicken", desc: "Creamy tomato-based curry", price: "₹350", icon: "🍗" },
          { title: "Paneer Tikka", desc: "Grilled cottage cheese with spices", price: "₹280", icon: "🧀" },
          { title: "Biryani", desc: "Fragrant basmati rice with meat", price: "₹320", icon: "🍚" },
        ],
      } as Section,
      {
        id: uuidv4(),
        type: "testimonials",
        enabled: true,
        order: 4,
        padding: "large",
        background: "secondary",
        alignment: "center",
        heading: "What Our Guests Say",
        subheading: "Loved by foodies across the city",
        testimonials: [
          {
            name: "Rahul Sharma",
            role: "Mumbai",
            rating: 5,
            text: "Best butter chicken in the city! Authentic taste and great service.",
          },
          {
            name: "Priya Nair",
            role: "Food Blogger",
            rating: 5,
            text: "The biryani here is outstanding. Highly recommend Mumbai Spice.",
          },
        ],
      } as Section,
      {
        id: uuidv4(),
        type: "contact",
        enabled: true,
        order: 5,
        padding: "large",
        background: "dark",
        alignment: "center",
        heading: "Visit Us",
        subheading: "Book your table today",
        email: "hello@mumbaispice.example",
        phone: "+91 22 1234 5678",
        address: "Bandra West, Mumbai, Maharashtra 400050",
        whatsapp: "+91 98765 43210",
        socialLinks: [
          { platform: "Instagram", url: "https://instagram.com/mumbaispice" },
          { platform: "WhatsApp", url: "https://wa.me/919876543210" },
        ],
      } as Section,
      footerSection(),
    ],
    footerSection(),
  );
}

function fitnessDemo(): WebsiteDefinition {
  return makeDefinition(
    "Iron Peak Gym - Mumbai",
    "Premium fitness gym with expert trainers in Mumbai.",
    { ...baseTheme, primary: "#0f172a", accent: "#f59e0b" },
    [
      navbarSection("Iron Peak"),
      {
        id: uuidv4(),
        type: "hero",
        enabled: true,
        order: 1,
        padding: "xlarge",
        background: "dark",
        alignment: "left",
        heading: "Build Strength. Transform Life.",
        subheading:
          "Join Mumbai's premier fitness gym. Expert trainers, flexible memberships, and a community that pushes you further.",
        cta: { label: "Join Today", href: "#pricing" },
        image: { src: placeholder("fitness"), alt: "Gym interior" },
      } as Section,
      {
        id: uuidv4(),
        type: "about",
        enabled: true,
        order: 2,
        padding: "large",
        background: "secondary",
        alignment: "left",
        heading: "About Iron Peak",
        subheading: "More than a gym",
        body:
          "At Iron Peak Gym, we believe fitness is for everyone. Our certified trainers design personalized programs to help you reach your goals, whether you're a beginner or an athlete.",
        features: [
          { title: "Certified Trainers", desc: "Experienced professionals guiding you" },
          { title: "Modern Equipment", desc: "State-of-the-art fitness machines" },
          { title: "Flexible Plans", desc: "Memberships for every lifestyle" },
        ],
      } as Section,
      {
        id: uuidv4(),
        type: "services",
        enabled: true,
        order: 3,
        padding: "large",
        background: "none",
        alignment: "center",
        heading: "Training Services",
        subheading: "Find your fit",
        services: [
          {
            title: "Personal Training",
            desc: "One-on-one coaching",
            price: "₹1,500/session",
            icon: "🏋️",
          },
          { title: "Group Classes", desc: "HIIT, yoga, and strength", price: "₹800/class", icon: "🧘" },
          {
            title: "Nutrition Coaching",
            desc: "Custom meal planning",
            price: "₹3,000/mo",
            icon: "🥗",
          },
        ],
      } as Section,
      {
        id: uuidv4(),
        type: "pricing",
        enabled: true,
        order: 4,
        padding: "large",
        background: "secondary",
        alignment: "center",
        heading: "Membership Plans",
        subheading: "Choose your path to fitness",
        plans: [
          {
            name: "Basic",
            price: "₹999/mo",
            description: "Gym access only",
            features: ["Gym access", "Locker room", "Basic equipment"],
            popular: false,
            cta: { label: "Join Basic", href: "#pricing" },
          },
          {
            name: "Pro",
            price: "₹1,999/mo",
            description: "Gym + group classes",
            features: [
              "Gym access",
              "All group classes",
              "Trainer consultation",
            ],
            popular: true,
            cta: { label: "Join Pro", href: "#pricing" },
          },
          {
            name: "Elite",
            price: "₹3,499/mo",
            description: "Full access + personal training",
            features: [
              "Everything in Pro",
              "2 personal sessions/week",
              "Nutrition plan",
            ],
            popular: false,
            cta: { label: "Join Elite", href: "#pricing" },
          },
        ],
      } as Section,
      {
        id: uuidv4(),
        type: "testimonials",
        enabled: true,
        order: 5,
        padding: "large",
        background: "dark",
        alignment: "center",
        heading: "Member Results",
        subheading: "Real transformations",
        testimonials: [
          {
            name: "Amit Patel",
            role: "Member",
            rating: 5,
            text: "Lost 12kg in 3 months. The trainers here are incredible!",
          },
          {
            name: "Neha Singh",
            role: "Member",
            rating: 5,
            text: "Best gym in Mumbai. Love the group classes.",
          },
        ],
      } as Section,
      {
        id: uuidv4(),
        type: "contact",
        enabled: true,
        order: 6,
        padding: "large",
        background: "dark",
        alignment: "center",
        heading: "Get in Touch",
        subheading: "WhatsApp us directly",
        email: "hello@ironpeak.example",
        phone: "+91 22 9876 5432",
        address: "Andheri West, Mumbai, Maharashtra",
        whatsapp: "+91 98765 12345",
        socialLinks: [],
      } as Section,
      footerSection(),
    ],
    footerSection(),
  );
}

function coachingDemo(): WebsiteDefinition {
  return makeDefinition(
    "BrightMind Coaching Institute",
    "Expert coaching for competitive exams in Mumbai.",
    { ...baseTheme, primary: "#7c3aed", accent: "#f59e0b" },
    [
      navbarSection("BrightMind"),
      {
        id: uuidv4(),
        type: "hero",
        enabled: true,
        order: 1,
        padding: "xlarge",
        background: "dark",
        alignment: "center",
        heading: "Excel in Your Exams",
        subheading:
          "Expert coaching for JEE, NEET, and board exams. Personalized attention and proven results.",
        cta: { label: "Enroll Now", href: "#contact" },
        image: { src: placeholder("classroom"), alt: "Coaching classroom" },
      } as Section,
      {
        id: uuidv4(),
        type: "about",
        enabled: true,
        order: 2,
        padding: "large",
        background: "secondary",
        alignment: "left",
        heading: "Why BrightMind?",
        subheading: "Trusted by thousands of students",
        body:
          "BrightMind Coaching Institute provides result-oriented coaching for competitive exams. With experienced faculty, comprehensive study material, and regular mock tests, we help students achieve their dream ranks.",
        features: [
          { title: "Expert Faculty", desc: "IITians and doctors teaching" },
          { title: "Small Batches", desc: "Personal attention to every student" },
          { title: "Mock Tests", desc: "Weekly tests and performance analysis" },
        ],
      } as Section,
      {
        id: uuidv4(),
        type: "services",
        enabled: true,
        order: 3,
        padding: "large",
        background: "none",
        alignment: "center",
        heading: "Courses",
        subheading: "What we teach",
        services: [
          { title: "JEE Main & Advanced", desc: "Engineering entrance coaching", price: "₹45,000/yr", icon: "📘" },
          { title: "NEET", desc: "Medical entrance coaching", price: "₹40,000/yr", icon: "🩺" },
          { title: "Board Exams", desc: "CBSE & ICSE preparation", price: "₹15,000/yr", icon: "📖" },
        ],
      } as Section,
      {
        id: uuidv4(),
        type: "testimonials",
        enabled: true,
        order: 4,
        padding: "large",
        background: "secondary",
        alignment: "center",
        heading: "Student Success",
        subheading: "Top ranks every year",
        testimonials: [
          {
            name: "Rohan Verma",
            role: "JEE Advanced AIR 412",
            rating: 5,
            text: "BrightMind's faculty made all the difference in my preparation.",
          },
          {
            name: "Sneha Reddy",
            role: "NEET Qualifier",
            rating: 5,
            text: "The mock tests and personal attention helped me crack NEET.",
          },
        ],
      } as Section,
      {
        id: uuidv4(),
        type: "contact",
        enabled: true,
        order: 5,
        padding: "large",
        background: "dark",
        alignment: "center",
        heading: "Enroll Today",
        subheading: "Limited seats available",
        email: "admissions@brightmind.example",
        phone: "+91 22 2222 3333",
        address: "Dadar East, Mumbai, Maharashtra 400014",
        whatsapp: "+91 98765 11111",
        socialLinks: [],
      } as Section,
      footerSection(),
    ],
    footerSection(),
  );
}

function portfolioDemo(): WebsiteDefinition {
  return makeDefinition(
    "Alex Rivera - Portfolio",
    "Product designer & developer based in Mumbai.",
    { ...baseTheme, primary: "#6366f1", accent: "#f59e0b" },
    [
      navbarSection("Alex Rivera"),
      {
        id: uuidv4(),
        type: "hero",
        enabled: true,
        order: 1,
        padding: "xlarge",
        background: "dark",
        alignment: "left",
        heading: "Designing Digital Experiences",
        subheading:
          "I craft thoughtful, user-centered digital products for startups and growing brands.",
        cta: { label: "View Work", href: "#products" },
        image: { src: placeholder("designer"), alt: "Designer portrait" },
      } as Section,
      {
        id: uuidv4(),
        type: "about",
        enabled: true,
        order: 2,
        padding: "large",
        background: "secondary",
        alignment: "left",
        heading: "About Me",
        subheading: "Designer + Developer",
        body:
          "I'm a product designer and frontend developer passionate about creating accessible, beautiful digital experiences. Based in Mumbai, I work with startups and founders worldwide.",
        features: [
          { title: "Product Design", desc: "UI/UX design for web and mobile" },
          { title: "Frontend Dev", desc: "React, Next.js, and modern tooling" },
          { title: "Branding", desc: "Visual identity and design systems" },
        ],
      } as Section,
      {
        id: uuidv4(),
        type: "products",
        enabled: true,
        order: 3,
        padding: "large",
        background: "none",
        alignment: "center",
        heading: "Selected Work",
        subheading: "Recent projects",
        products: [
          {
            title: "SiteForge AI",
            desc: "AI-powered website builder platform",
            price: "SaaS",
            image: { src: placeholder("saas&seed=1"), alt: "SaaS dashboard" },
          },
          {
            title: "FinTrack",
            desc: "Personal finance management app",
            price: "App",
            image: { src: placeholder("app&seed=2"), alt: "Finance app" },
          },
          {
            title: "Studio K",
            desc: "Creative agency website",
            price: "Website",
            image: { src: placeholder("agency&seed=3"), alt: "Agency site" },
          },
        ],
      } as Section,
      {
        id: uuidv4(),
        type: "testimonials",
        enabled: true,
        order: 4,
        padding: "large",
        background: "secondary",
        alignment: "center",
        heading: "Client Feedback",
        subheading: "Trusted by great teams",
        testimonials: [
          {
            name: "Maya Chen",
            role: "Founder, Lumina",
            rating: 5,
            text: "Alex delivered an exceptional product. Highly recommended!",
          },
        ],
      } as Section,
      {
        id: uuidv4(),
        type: "contact",
        enabled: true,
        order: 5,
        padding: "large",
        background: "dark",
        alignment: "center",
        heading: "Let's Work Together",
        subheading: "Available for new projects",
        email: "hello@alexrivera.example",
        phone: "+91 98765 00000",
        address: "Bandra West, Mumbai, Maharashtra",
        whatsapp: "+91 98765 00000",
        socialLinks: [
          { platform: "GitHub", url: "https://github.com/alexrivera" },
          { platform: "Instagram", url: "https://instagram.com/alexrivera" },
        ],
      } as Section,
      footerSection(),
    ],
    footerSection(),
  );
}

function agencyDemo(): WebsiteDefinition {
  return makeDefinition(
    "Nexus Digital Agency",
    "Full-service digital agency for modern brands.",
    { ...baseTheme, primary: "#0f172a", accent: "#22d3ee" },
    [
      navbarSection("Nexus"),
      {
        id: uuidv4(),
        type: "hero",
        enabled: true,
        order: 1,
        padding: "xlarge",
        background: "dark",
        alignment: "left",
        heading: "Digital Experiences That Convert",
        subheading:
          "We help ambitious brands grow with strategy, design, and high-performance websites.",
        cta: { label: "Start a Project", href: "#contact" },
        image: { src: placeholder("agency"), alt: "Agency team" },
      } as Section,
      {
        id: uuidv4(),
        type: "about",
        enabled: true,
        order: 2,
        padding: "large",
        background: "secondary",
        alignment: "left",
        heading: "Our Story",
        subheading: "Built for growth",
        body:
          "Nexus Digital Agency is a collective of designers, developers, and strategists. We build digital products that look great and perform even better.",
        features: [
          { title: "Strategy", desc: "Research-driven brand strategy" },
          { title: "Design", desc: "Award-winning visual design" },
          { title: "Development", desc: "Fast, accessible, scalable code" },
        ],
      } as Section,
      {
        id: uuidv4(),
        type: "services",
        enabled: true,
        order: 3,
        padding: "large",
        background: "none",
        alignment: "center",
        heading: "Our Services",
        subheading: "Everything you need online",
        services: [
          { title: "Web Design", desc: "Custom website design", price: "From ₹50,000", icon: "🎨" },
          { title: "Web Development", desc: "Next.js, React, and more", price: "From ₹75,000", icon: "💻" },
          { title: "SEO & Marketing", desc: "Grow your organic reach", price: "From ₹25,000", icon: "📈" },
        ],
      } as Section,
      {
        id: uuidv4(),
        type: "pricing",
        enabled: true,
        order: 4,
        padding: "large",
        background: "secondary",
        alignment: "center",
        heading: "Simple, Transparent Pricing",
        subheading: "Packages for every stage",
        plans: [
          {
            name: "Launch",
            price: "₹75,000",
            description: "One-page website",
            features: ["Custom design", "Responsive", "Basic SEO"],
            popular: false,
            cta: { label: "Choose Launch", href: "#pricing" },
          },
          {
            name: "Growth",
            price: "₹1,50,000",
            description: "Multi-page website",
            features: ["Up to 6 pages", "CMS", "SEO + Analytics"],
            popular: true,
            cta: { label: "Choose Growth", href: "#pricing" },
          },
        ],
      } as Section,
      {
        id: uuidv4(),
        type: "testimonials",
        enabled: true,
        order: 5,
        padding: "large",
        background: "dark",
        alignment: "center",
        heading: "Client Love",
        subheading: "Results that speak",
        testimonials: [
          {
            name: "Karan Mehta",
            role: "CEO, Zylo",
            rating: 5,
            text: "Nexus transformed our online presence. Incredible team.",
          },
        ],
      } as Section,
      {
        id: uuidv4(),
        type: "contact",
        enabled: true,
        order: 6,
        padding: "large",
        background: "dark",
        alignment: "center",
        heading: "Get in Touch",
        subheading: "Let's build something great",
        email: "hello@nexus.example",
        phone: "+91 22 5555 6666",
        address: "Lower Parel, Mumbai, Maharashtra 400013",
        whatsapp: "+91 98765 55555",
        socialLinks: [],
      } as Section,
      footerSection(),
    ],
    footerSection(),
  );
}

function salonDemo(): WebsiteDefinition {
  return makeDefinition(
    "Glow Beauty Salon",
    "Premium beauty and wellness salon in Mumbai.",
    { ...baseTheme, primary: "#db2777", accent: "#f59e0b" },
    [
      navbarSection("Glow Beauty"),
      {
        id: uuidv4(),
        type: "hero",
        enabled: true,
        order: 1,
        padding: "xlarge",
        background: "dark",
        alignment: "center",
        heading: "Feel Beautiful. Feel Confident.",
        subheading:
          "Luxury beauty treatments and wellness services in the heart of Mumbai.",
        cta: { label: "Book Now", href: "#contact" },
        image: { src: placeholder("salon"), alt: "Beauty salon" },
      } as Section,
      {
        id: uuidv4(),
        type: "services",
        enabled: true,
        order: 2,
        padding: "large",
        background: "secondary",
        alignment: "center",
        heading: "Our Services",
        subheading: "Pamper yourself",
        services: [
          { title: "Hair Styling", desc: "Cut, color, and blow-dry", price: "₹800", icon: "💇" },
          { title: "Facial", desc: "Glowing skin treatment", price: "₹1,200", icon: "✨" },
          { title: "Bridal Makeup", desc: "Special day glamour", price: "₹5,000", icon: "💄" },
        ],
      } as Section,
      {
        id: uuidv4(),
        type: "gallery",
        enabled: true,
        order: 3,
        padding: "large",
        background: "none",
        alignment: "center",
        heading: "Gallery",
        subheading: "Our work",
        images: [
          { src: placeholder("beauty1"), alt: "Hair styling" },
          { src: placeholder("beauty2"), alt: "Facial treatment" },
          { src: placeholder("beauty3"), alt: "Bridal makeup" },
        ],
      } as Section,
      {
        id: uuidv4(),
        type: "contact",
        enabled: true,
        order: 4,
        padding: "large",
        background: "dark",
        alignment: "center",
        heading: "Book an Appointment",
        subheading: "WhatsApp to book",
        email: "hello@glowbeauty.example",
        phone: "+91 22 7777 8888",
        address: "Juhu, Mumbai, Maharashtra 400049",
        whatsapp: "+91 98765 77777",
        socialLinks: [],
      } as Section,
      footerSection(),
    ],
    footerSection(),
  );
}

function realEstateDemo(): WebsiteDefinition {
  return makeDefinition(
    "Coastline Realty",
    "Luxury real estate along the Mumbai coastline.",
    { ...baseTheme, primary: "#1e293b", accent: "#0ea5e9" },
    [
      navbarSection("Coastline Realty"),
      {
        id: uuidv4(),
        type: "hero",
        enabled: true,
        order: 1,
        padding: "xlarge",
        background: "dark",
        alignment: "left",
        heading: "Your Dream Home Awaits",
        subheading:
          "Exclusive properties with breathtaking views along Mumbai's coastline.",
        cta: { label: "Browse Properties", href: "#gallery" },
        image: { src: placeholder("realestate"), alt: "Luxury home" },
      } as Section,
      {
        id: uuidv4(),
        type: "about",
        enabled: true,
        order: 2,
        padding: "large",
        background: "secondary",
        alignment: "left",
        heading: "About Coastline Realty",
        subheading: "Trusted real estate advisors",
        body:
          "Coastline Realty specializes in luxury residential and commercial properties along Mumbai's most desirable locations. Our team provides personalized service from search to closing.",
        features: [
          { title: "Luxury Properties", desc: "Premium listings only" },
          { title: "Expert Agents", desc: "Market knowledge you can trust" },
          { title: "End-to-End Support", desc: "From viewing to closing" },
        ],
      } as Section,
      {
        id: uuidv4(),
        type: "gallery",
        enabled: true,
        order: 3,
        padding: "large",
        background: "none",
        alignment: "center",
        heading: "Featured Properties",
        subheading: "Current listings",
        images: [
          { src: placeholder("house1"), alt: "Sea-view apartment" },
          { src: placeholder("house2"), alt: "Luxury villa" },
          { src: placeholder("house3"), alt: "Penthouse" },
        ],
      } as Section,
      {
        id: uuidv4(),
        type: "contact",
        enabled: true,
        order: 4,
        padding: "large",
        background: "dark",
        alignment: "center",
        heading: "Schedule a Viewing",
        subheading: "Contact our team",
        email: "sales@coastlinerealty.example",
        phone: "+91 22 4444 5555",
        address: "Marine Drive, Mumbai, Maharashtra 400002",
        whatsapp: "+91 98765 44444",
        socialLinks: [],
      } as Section,
      footerSection(),
    ],
    footerSection(),
  );
}
