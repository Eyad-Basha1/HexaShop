"use client";

import { useActionState } from "react";
import { signInAdmin } from "@/lib/actions";
import type { AdminCredentials } from "@/lib/auth";

export default function LoginForm({
  credentials,
}: {
  credentials: AdminCredentials;
}) {
  const [state, formAction, pending] = useActionState(signInAdmin, undefined);

  return (
    <form action={formAction} className="admin-login-form">
      <div className="form-group">
        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          defaultValue={credentials.email}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="password">Password</label>
        <input
          type="password"
          id="password"
          name="password"
          defaultValue={credentials.password}
          required
        />
      </div>

      {state?.error && <p className="admin-login-error">{state.error}</p>}

      <button type="submit" className="checkout-submit" disabled={pending}>
        {pending ? "Signing In..." : "Sign In"}
      </button>
    </form>
  );
}
