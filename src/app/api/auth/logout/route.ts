import { NextResponse } from "next/server";

export async function POST() {
  const demoMode = process.env.DEMO_MODE === "true";

  if (!demoMode) {
    const supabase = await require("@/lib/supabase/server").createServerSupabaseClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
  }

  return NextResponse.json({ ok: true });
}
