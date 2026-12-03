import { NextResponse } from "next/server";
import { z } from "zod";

const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  full_name: z.string().min(1).max(120).optional(),
});

export async function POST(request: Request) {
  const demoMode = process.env.DEMO_MODE === "true";

  if (demoMode) {
    const body = await request.json().catch(() => ({}));
    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid registration data" }, { status: 400 });
    }
    return NextResponse.json({
      user: {
        id: "demo-user-1",
        email: parsed.data.email,
        full_name: parsed.data.full_name || "Demo User",
      },
      demo: true,
    });
  }

  const supabase = await require("@/lib/supabase/server").createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "Authentication not configured" }, { status: 500 });
  }

  const body = await request.json().catch(() => ({}));
  const parsed = registerSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid registration data" }, { status: 400 });
  }

  const { data, error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: { data: { full_name: parsed.data.full_name } },
  });

  if (error || !data.user) {
    return NextResponse.json({ error: error?.message || "Registration failed" }, { status: 400 });
  }

  return NextResponse.json({ user: data.user, demo: false });
}
