import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

/**
 * SiteForge AI request proxy (Next.js 16 `proxy.ts` convention).
 * Enforces authentication for the app shell when Supabase is configured.
 * In demo mode (DEMO_MODE=true) all routes are open so the app is usable
 * without any external credentials.
 */
export async function proxy(request: NextRequest) {
  const response = NextResponse.next({
    request: { headers: request.headers },
  });

  // Demo mode: no auth enforcement, no Supabase session refresh.
  if (process.env.DEMO_MODE === "true") {
    return response;
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  // If Supabase is not configured, do not enforce auth.
  if (!supabaseUrl || !supabaseAnonKey) {
    return response;
  }

  const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      get(name: string) {
        return request.cookies.get(name)?.value;
      },
      set(name: string, value: string, options: CookieOptions) {
        response.cookies.set({ name, value, ...options });
      },
      remove(name: string, options: CookieOptions) {
        response.cookies.set({ name, value: "", ...options });
      },
    },
  });

  // Refresh session so cookies stay valid.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const pathname = request.nextUrl.pathname;

  const publicRoutes = [
    "/",
    "/login",
    "/register",
    "/forgot-password",
    "/features",
    "/pricing",
    "/docs",
    "/privacy",
    "/terms",
    "/s",
  ];
  const isPublicRoute =
    publicRoutes.includes(pathname) || pathname.startsWith("/s/");
  const isAuthApi = pathname.startsWith("/api/auth");
  const isApi = pathname.startsWith("/api/");

  if (!user && !isPublicRoute && !isAuthApi && !isApi) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Authenticated users should not see login/register.
  if (user && (pathname === "/login" || pathname === "/register")) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.png$|.*\\.jpg$|.*\\.jpeg$|.*\\.gif$|.*\\.svg$).*)",
  ],
};
