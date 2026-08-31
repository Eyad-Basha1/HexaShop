import type { Metadata } from "next";
import PageHeading from "@/components/PageHeading/PageHeading";
import LoginForm from "./components/LoginForm";
import { adminCredentials } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Hexashop - Admin Login",
};

export default function AdminLoginPage() {
  return (
    <>
      <PageHeading
        title="Admin Login"
        subtitle="Sign in to access the admin panel."
      />
      <section className="section" id="admin-login">
        <div className="container">
          <div className="admin-login-box">
            <LoginForm credentials={adminCredentials} />
          </div>
        </div>
      </section>
    </>
  );
}
