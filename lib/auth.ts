import { cookies } from "next/headers";

export const ADMIN_COOKIE = "admin-session";

export type AdminCredentials = {
  email: string;
  password: string;
  role: string;
};

/**
 * Public demo login for the admin screens.
 * This is not a secret and not real authentication: the "session" is a plain
 * cookie, and the only check is the comparison in isValidAdmin() below.
 */
export const DEMO_ADMIN_CREDENTIALS: AdminCredentials = {
  email: "demo@hexashop.dev",
  password: "demo1234",
  role: "admin",
};

export const adminCredentials: AdminCredentials = {
  email: process.env.ADMIN_EMAIL || DEMO_ADMIN_CREDENTIALS.email,
  password: process.env.ADMIN_PASSWORD || DEMO_ADMIN_CREDENTIALS.password,
  role: process.env.ADMIN_ROLE || DEMO_ADMIN_CREDENTIALS.role,
};

export function isValidAdmin(email: string, password: string): boolean {
  if (
    email === DEMO_ADMIN_CREDENTIALS.email &&
    password === DEMO_ADMIN_CREDENTIALS.password
  ) {
    return true;
  }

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
