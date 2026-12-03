import { NextResponse } from "next/server";
import { getCredits, DEMO_USER_ID } from "@/lib/demo/storage";

export async function GET() {
  const demoMode = process.env.DEMO_MODE === "true";
  const userId = DEMO_USER_ID;

  if (demoMode) {
    return NextResponse.json({ credits: getCredits(userId), demo: true });
  }

  const supabase = await require("@/lib/supabase/server").createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "Database not configured" }, { status: 500 });
  }

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const { data } = await supabase
    .from("usage_credits")
    .select("credits")
    .eq("user_id", user.id)
    .single();

  return NextResponse.json({ credits: data?.credits || 0, demo: false });
}
