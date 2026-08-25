import type { Metadata } from "next";
import PageHeading from "@/components/PageHeading/PageHeading";
import CartList from "./components/CartList";

export const metadata: Metadata = {
  title: "Hexashop - Your Cart",
};

export default function CartPage() {
  return (
    <>
      <PageHeading
        title="Your Cart"
        subtitle="Review your selected items and complete your order."
      />
      <section className="section" id="cart">
        <div className="container">
          <CartList />
        </div>
      </section>
    </>
  );
}
