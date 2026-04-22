import { NextResponse } from "next/server";

const ROLE_COOKIE_NAME = "rehab_role";

export async function POST(request: Request) {
  const response = NextResponse.redirect(new URL("/", request.url));
  response.cookies.delete(ROLE_COOKIE_NAME);
  return response;
}
