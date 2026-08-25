import type { Metadata } from "next";
import PageHeading from "@/components/PageHeading/PageHeading";
import CheckoutView from "./components/CheckoutView";

export const metadata: Metadata = {
  title: "Hexashop - Checkout",
};

export default function CheckoutPage() {
  return (
    <>
      <PageHeading
        title="Checkout"
        subtitle="Complete your order by filling in the details below."
      />
      <section className="section" id="checkout">
        <div className="container">
          <CheckoutView />
        </div>
      </section>
    </>
  );
}
