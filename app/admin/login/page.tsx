import type { Metadata } from "next";
import PageHeading from "@/components/PageHeading/PageHeading";
import LoginForm from "./components/LoginForm";
import { DEMO_ADMIN_CREDENTIALS } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Hexashop - Admin Login",
};

export default function AdminLoginPage() {
  return (
    <>
      <PageHeading
        title="Admin Login"
        subtitle="Demo login - sign in to click through the admin panel."
      />
      <section className="section" id="admin-login">
        <div className="container">
          <div className="admin-login-box">
            <LoginForm credentials={DEMO_ADMIN_CREDENTIALS} />
          </div>
        </div>
      </section>
    </>
  );
}
