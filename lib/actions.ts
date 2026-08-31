"use server";

import { redirect } from "next/navigation";
import { createSession, isValidAdmin } from "./auth";

export type AuthState = {
  error?: string;
} | undefined;

export async function signInAdmin(
  prevState: AuthState,
  formData: FormData
): Promise<AuthState> {
  const email = String(formData.get("email") || "");
  const password = String(formData.get("password") || "");

  if (!isValidAdmin(email, password)) {
    return { error: "Unauthorized: Invalid credentials or insufficient role." };
  }

  await createSession();
  redirect("/admin");
}
