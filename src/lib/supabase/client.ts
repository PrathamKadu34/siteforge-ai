import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export function getSupabaseClientConfig() {
  if (!supabaseUrl || !supabaseAnonKey) {
    return null;
  }
  return { url: supabaseUrl, key: supabaseAnonKey };
}

export function createBrowserSupabaseClient() {
  const config = getSupabaseClientConfig();
  if (!config) return null;
  return createClient(config.url, config.key);
}

export { supabaseUrl, supabaseAnonKey };
