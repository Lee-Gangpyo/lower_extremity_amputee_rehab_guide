import { cookies } from "next/headers";
import type { UserRole } from "@/lib/types";

export const ROLE_COOKIE_NAME = "rehab_role";

export async function getCurrentRole(): Promise<UserRole | null> {
  const store = await cookies();
  const role = store.get(ROLE_COOKIE_NAME)?.value;
  return role === "admin" || role === "clinician" ? role : null;
}

export async function getCurrentUserState() {
  const role = await getCurrentRole();
  return {
    role,
    isAuthenticated: Boolean(role),
  };
}
