import { cookies } from "next/headers";

export const ADMIN_COOKIE = "admin-session";

export type AdminCredentials = {
  email: string;
  password: string;
  role: string;
};

export const adminCredentials: AdminCredentials = {
  email: process.env.ADMIN_EMAIL || "",
  password: process.env.ADMIN_PASSWORD || "",
  role: process.env.ADMIN_ROLE || "admin",
};

export function isValidAdmin(email: string, password: string): boolean {
  return (
    email === adminCredentials.email &&
    password === adminCredentials.password &&
    adminCredentials.role === "admin"
  );
}

export async function createSession() {
  const cookieStore = await cookies();
  cookieStore.set(ADMIN_COOKIE, "authenticated", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24,
  });
}

export async function destroySession() {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_COOKIE);
}

export async function isAdminSession(): Promise<boolean> {
  const cookieStore = await cookies();
  return cookieStore.has(ADMIN_COOKIE);
}
