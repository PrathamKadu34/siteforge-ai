export type Plan = "free" | "pro" | "business";

export interface SubscriptionPlan {
  id: Plan;
  name: string;
  description: string;
  price: string;
  interval: "month" | "year";
  credits: number;
  projects: number;
  features: string[];
  branding: boolean;
  export: boolean;
  popular?: boolean;
}

export interface User {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  created_at: string;
}

export interface Project {
  id: string;
  user_id: string;
  name: string;
  description: string | null;
  website_schema: string; // JSON string
  status: "draft" | "published" | "archived";
  created_at: string;
  updated_at: string;
}

export interface ProjectVersion {
  id: string;
  project_id: string;
  version_number: number;
  website_schema: string;
  created_at: string;
}

export interface PublishedSite {
  id: string;
  project_id: string;
  user_id: string;
  slug: string;
  published: boolean;
  created_at: string;
}

export interface UsageCredits {
  id: string;
  user_id: string;
  credits: number;
  updated_at: string;
}

export interface Subscription {
  id: string;
  user_id: string;
  plan: Plan;
  status: "active" | "canceled" | "past_due" | "inactive";
  expires_at: string | null;
}

export type Device = "desktop" | "tablet" | "mobile";

export interface Toast {
  id: string;
  title: string;
  description?: string;
  variant?: "default" | "destructive" | "success";
}
