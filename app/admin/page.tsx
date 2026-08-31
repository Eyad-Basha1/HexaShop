import type { Metadata } from "next";
import Link from "next/link";
import PageHeading from "@/components/PageHeading/PageHeading";

export const metadata: Metadata = {
  title: "Hexashop - Admin Panel",
};

export default function AdminPage() {
  return (
    <>
      <PageHeading
        title="Admin Panel"
        subtitle="Manage your Hexashop store."
      />
      <section className="section" id="admin">
        <div className="container">
          <p>Welcome to the admin panel. Only authorized admins can view this page.</p>
          <div className="main-border-button dark-button">
            <Link href="/">Back To Home</Link>
          </div>
        </div>
      </section>
    </>
  );
}
