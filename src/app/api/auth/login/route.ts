import { NextResponse } from "next/server";
import { z } from "zod";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export async function POST(request: Request) {
  const demoMode = process.env.DEMO_MODE === "true";

  if (demoMode) {
    // Demo mode: accept any credentials, return a demo session token.
    const body = await request.json().catch(() => ({}));
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 400 });
    }
    return NextResponse.json({
      user: { id: "demo-user-1", email: parsed.data.email, full_name: "Demo User" },
      session_token: "demo-session",
      demo: true,
    });
  }

  const supabase = await require("@/lib/supabase/server").createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "Authentication not configured" }, { status: 500 });
  }

  const body = await request.json().catch(() => ({}));
  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid email or password" }, { status: 400 });
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  });

  if (error || !data.user) {
    return NextResponse.json({ error: error?.message || "Login failed" }, { status: 401 });
  }

  return NextResponse.json({ user: data.user, demo: false });
}
