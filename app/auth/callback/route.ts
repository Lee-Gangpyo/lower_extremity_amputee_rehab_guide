import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { getSiteUrl, isSupabaseConfigured } from "@/lib/supabase";

const ROLE_COOKIE_NAME = "rehab_role";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const next = url.searchParams.get("next") ?? "/workspace";

  if (!isSupabaseConfigured()) {
    return NextResponse.redirect(new URL(`/login?error=supabase-not-configured`, request.url));
  }

  const cookieStore = await cookies();
  const response = NextResponse.redirect(new URL(next, getSiteUrl()));

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            response.cookies.set(name, value, options);
          });
        },
      },
    },
  );

  const code = url.searchParams.get("code");

  if (code) {
    const { data } = await supabase.auth.exchangeCodeForSession(code);
    const role = data.user?.app_metadata?.role === "admin" ? "admin" : "clinician";
    response.cookies.set(ROLE_COOKIE_NAME, role, {
      httpOnly: true,
      path: "/",
      sameSite: "lax",
    });
  }

  return response;
}
