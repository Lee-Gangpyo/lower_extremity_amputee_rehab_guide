import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

const ROLE_COOKIE_NAME = "rehab_role";

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const role = request.cookies.get(ROLE_COOKIE_NAME)?.value;

  const isWorkspaceRoute = pathname.startsWith("/workspace");
  const isAdminRoute = pathname.startsWith("/admin");

  if ((isWorkspaceRoute || isAdminRoute) && !role) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("next", `${pathname}${search}`);
    return NextResponse.redirect(loginUrl);
  }

  if (isAdminRoute && role !== "admin") {
    return NextResponse.redirect(new URL("/workspace", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/workspace/:path*", "/admin/:path*"],
};
