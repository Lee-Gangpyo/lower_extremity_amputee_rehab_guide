import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { getSiteUrl, isSupabaseConfigured } from "@/lib/supabase";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const next = url.searchParams.get("next") ?? "/workspace";

  if (!isSupabaseConfigured()) {
    return NextResponse.redirect(
      new URL(`/login?error=supabase-not-configured&next=${encodeURIComponent(next)}`, request.url),
    );
  }

  const cookieStore = await cookies();
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll() {},
      },
    },
  );

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${getSiteUrl()}/auth/callback?next=${encodeURIComponent(next)}`,
    },
  });

  if (error || !data.url) {
    return NextResponse.redirect(
      new URL(`/login?error=oauth-start-failed&next=${encodeURIComponent(next)}`, request.url),
    );
  }

  return NextResponse.redirect(data.url);
}
