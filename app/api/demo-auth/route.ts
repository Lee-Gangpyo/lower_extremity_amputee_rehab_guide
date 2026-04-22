import { NextResponse } from "next/server";

const ROLE_COOKIE_NAME = "rehab_role";

export async function POST(request: Request) {
  const formData = await request.formData();
  const role = formData.get("role");
  const next = formData.get("next");
  const destination = typeof next === "string" && next ? next : "/workspace";
  const response = NextResponse.redirect(new URL(destination, request.url));

  if (role === "admin" || role === "clinician") {
    response.cookies.set(ROLE_COOKIE_NAME, role, {
      httpOnly: true,
      path: "/",
      sameSite: "lax",
    });
  }

  return response;
}
