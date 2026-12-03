import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { cookies } from "next/headers";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

/**
 * Create a Supabase client using cookies (for Server Components / Server Actions).
 * Uses the anon key so RLS applies based on the user's session.
 */
export async function createServerSupabaseClient() {
  if (!supabaseUrl || !supabaseAnonKey) {
    return null;
  }
  const cookieStore = await cookies();
  return createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      get(name: string) {
        return cookieStore.get(name)?.value;
      },
      set(name: string, value: string, options: CookieOptions) {
        try {
          cookieStore.set({ name, value, ...options });
        } catch {
          // The `set` method was called from a Server Component.
        }
      },
      remove(name: string, options: CookieOptions) {
        try {
          cookieStore.set({ name, value: "", ...options });
        } catch {
          // Ignore.
        }
      },
    },
  });
}

/**
 * Create a Supabase admin client with the service role key.
 * SERVER SIDE ONLY. Bypasses Row Level Security. Use only for trusted
 * server-side operations (e.g. publishing, exports, credit adjustments).
 * Never expose this to the browser.
 */
export function createAdminSupabaseClient() {
  if (!supabaseUrl || !supabaseServiceRoleKey) {
    return null;
  }
  return createClient(supabaseUrl, supabaseServiceRoleKey, {
    auth: { persistSession: false },
  });
}

/**
 * Assert that service-role credentials are available for admin operations.
 */
export function requireServiceRole() {
  if (!supabaseServiceRoleKey) {
    throw new Error("SUPABASE_SERVICE_ROLE_KEY is not configured");
  }
  if (!supabaseUrl) {
    throw new Error("SUPABASE_URL is not configured");
  }
  return { url: supabaseUrl, key: supabaseServiceRoleKey };
}

export { supabaseUrl, supabaseAnonKey, supabaseServiceRoleKey };
