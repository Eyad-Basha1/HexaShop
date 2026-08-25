import type { Metadata } from "next";
import PageHeading from "@/components/PageHeading/PageHeading";
import OrderCheck from "./components/OrderCheck";

export const metadata: Metadata = {
  title: "Hexashop - Track Your Order",
};

export default function OrderPage() {
  return (
    <>
      <PageHeading
        title="Track Your Order"
        subtitle="Enter your order details to check the current status."
      />
      <section className="section" id="order">
        <div className="container">
          <OrderCheck />
        </div>
      </section>
    </>
  );
}
