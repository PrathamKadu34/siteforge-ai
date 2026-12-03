import { NextResponse } from "next/server";

export async function GET() {
  const demoMode = process.env.DEMO_MODE === "true";

  if (demoMode) {
    return NextResponse.json({
      user: { id: "demo-user-1", email: "demo@example.com", full_name: "Demo User" },
      demo: true,
    });
  }

  const supabase = await require("@/lib/supabase/server").createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "Not configured" }, { status: 500 });
  }

  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  return NextResponse.json({ user, demo: false });
}
