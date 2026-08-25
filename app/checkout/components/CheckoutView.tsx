"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/Cart/CartContext";

export default function CheckoutView() {
  const { items, count, total, clear } = useCart();
  const [placed, setPlaced] = useState(false);

  if (count === 0 && !placed) {
    return (
      <div className="cart-empty">
        <i className="fa fa-shopping-cart"></i>
        <h4>Your cart is empty</h4>
        <p>Add some products before checking out.</p>
        <div className="main-border-button dark-button">
          <Link href="/products">Browse Products</Link>
        </div>
      </div>
    );
  }

  if (placed) {
    return (
      <div className="checkout-success">
        <i className="fa fa-check-circle"></i>
        <h4>Order Placed Successfully!</h4>
        <p>Thank you for your purchase. You will receive a confirmation email shortly.</p>
        <div className="main-border-button dark-button">
          <Link href="/">Back To Home</Link>
        </div>
      </div>
    );
  }

  const shipping = total >= 100 ? 0 : 9.99;
  const tax = total * 0.08;
  const grandTotal = total + shipping + tax;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    clear();
    setPlaced(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <form className="checkout-grid" onSubmit={handleSubmit}>
      <div className="checkout-form">
        <h3>Shipping Information</h3>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="firstName">First Name</label>
            <input type="text" id="firstName" required />
          </div>
          <div className="form-group">
            <label htmlFor="lastName">Last Name</label>
            <input type="text" id="lastName" required />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input type="email" id="email" required />
        </div>

        <div className="form-group">
          <label htmlFor="address">Street Address</label>
          <input type="text" id="address" required />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="city">City</label>
            <input type="text" id="city" required />
          </div>
          <div className="form-group">
            <label htmlFor="zip">Zip Code</label>
            <input type="text" id="zip" required />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="country">Country</label>
          <input type="text" id="country" required />
        </div>

        <h3>Payment Details</h3>

        <div className="form-group">
          <label htmlFor="cardName">Name on Card</label>
          <input type="text" id="cardName" required />
        </div>

        <div className="form-group">
          <label htmlFor="cardNumber">Card Number</label>
          <input type="text" id="cardNumber" placeholder="**** **** **** ****" required />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="expiry">Expiry Date</label>
            <input type="text" id="expiry" placeholder="MM / YY" required />
          </div>
          <div className="form-group">
            <label htmlFor="cvv">CVV</label>
            <input type="text" id="cvv" placeholder="***" required />
          </div>
        </div>

        <button type="submit" className="checkout-submit">
          Place Order — ${grandTotal.toFixed(2)}
        </button>
      </div>

      <div className="checkout-summary">
        <h3>Order Summary</h3>

        <ul className="summary-items">
          {items.map((item) => (
            <li key={item.key} className="summary-item">
              <img src={item.image} alt={item.name} />
              <div className="summary-item-info">
                <span className="summary-item-name">{item.name}</span>
                <span className="summary-item-variant">
                  {[item.color, item.size].filter(Boolean).join(" / ")}
                  {item.qty > 1 && ` × ${item.qty}`}
                </span>
              </div>
              <strong>${(item.price * item.qty).toFixed(2)}</strong>
            </li>
          ))}
        </ul>

        <div className="summary-totals">
          <div className="summary-line">
            <span>Subtotal</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <div className="summary-line">
            <span>Shipping</span>
            <span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
          </div>
          <div className="summary-line">
            <span>Tax (8%)</span>
            <span>${tax.toFixed(2)}</span>
          </div>
          <div className="summary-line summary-total">
            <strong>Total</strong>
            <strong>${grandTotal.toFixed(2)}</strong>
          </div>
        </div>

        <Link href="/cart" className="summary-back">
          <i className="fa fa-arrow-left"></i> Back to Cart
        </Link>
      </div>
    </form>
  );
}
