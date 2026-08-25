"use client";

import { useState } from "react";

type OrderStatus = "processing" | "shipped" | "out_for_delivery" | "delivered";

interface OrderData {
  orderId: string;
  email: string;
  date: string;
  status: OrderStatus;
  estimatedDelivery: string;
  items: { name: string; qty: number; price: number }[];
  address: string;
}

const MOCK_ORDERS: Record<string, OrderData> = {
  "HX-10024": {
    orderId: "HX-10024",
    email: "user@example.com",
    date: "Aug 20, 2026",
    status: "shipped",
    estimatedDelivery: "Aug 28, 2026",
    items: [
      { name: "Classic Spring", qty: 1, price: 120.0 },
      { name: "Air Force 1 X", qty: 2, price: 90.0 },
    ],
    address: "123 Main St, Amman, Jordan",
  },
  "HX-10087": {
    orderId: "HX-10087",
    email: "user@example.com",
    date: "Aug 23, 2026",
    status: "out_for_delivery",
    estimatedDelivery: "Aug 25, 2026",
    items: [
      { name: "New Green Jacket", qty: 1, price: 75.0 },
    ],
    address: "456 Oak Ave, Amman, Jordan",
  },
};

const STATUS_STEPS: { key: OrderStatus; label: string; icon: string }[] = [
  { key: "processing", label: "Order Placed", icon: "fa-check" },
  { key: "shipped", label: "Shipped", icon: "fa-truck" },
  { key: "out_for_delivery", label: "Out for Delivery", icon: "fa-shopping-bag" },
  { key: "delivered", label: "Delivered", icon: "fa-home" },
];

export default function OrderCheck() {
  const [orderId, setOrderId] = useState("");
  const [email, setEmail] = useState("");
  const [result, setResult] = useState<OrderData | null>(null);
  const [notFound, setNotFound] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setNotFound(false);
    setResult(null);
    const key = orderId.trim().toUpperCase();
    const order = MOCK_ORDERS[key];
    if (order && order.email === email.trim().toLowerCase()) {
      setResult(order);
    } else {
      setNotFound(true);
    }
  };

  const activeIndex = result
    ? STATUS_STEPS.findIndex((s) => s.key === result.status)
    : -1;

  return (
    <div className="order-check">
      <form className="order-form" onSubmit={handleSearch}>
        <h3>Find Your Order</h3>
        <p className="order-form-hint">
          Enter the order ID from your confirmation email and the email address used at checkout.
        </p>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="orderId">Order ID</label>
            <input
              type="text"
              id="orderId"
              placeholder="e.g. HX-10024"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="orderEmail">Email Address</label>
            <input
              type="email"
              id="orderEmail"
              placeholder="e.g. user@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
        </div>

        <button type="submit" className="order-submit">
          <i className="fa fa-search"></i> Track Order
        </button>
      </form>

      {notFound && (
        <div className="order-not-found">
          <i className="fa fa-exclamation-circle"></i>
          <p>No order found. Please check your order ID and email address.</p>
        </div>
      )}

      {result && (
        <div className="order-result">
          <div className="order-result-header">
            <div>
              <h3>Order {result.orderId}</h3>
              <span className="order-date">Placed on {result.date}</span>
            </div>
            <span className={`order-status-badge status-${result.status}`}>
              {result.status.replace(/_/g, " ")}
            </span>
          </div>

          <div className="order-timeline">
            {STATUS_STEPS.map((step, i) => (
              <div
                key={step.key}
                className={`timeline-step ${i <= activeIndex ? "active" : ""} ${i === activeIndex ? "current" : ""}`}
              >
                <div className="timeline-dot">
                  <i className={`fa ${step.icon}`}></i>
                </div>
                <span className="timeline-label">{step.label}</span>
                {i < STATUS_STEPS.length - 1 && (
                  <div className={`timeline-line ${i < activeIndex ? "filled" : ""}`}></div>
                )}
              </div>
            ))}
          </div>

          <div className="order-details-grid">
            <div className="order-detail-card">
              <h4>Estimated Delivery</h4>
              <p>{result.estimatedDelivery}</p>
            </div>
            <div className="order-detail-card">
              <h4>Shipping Address</h4>
              <p>{result.address}</p>
            </div>
          </div>

          <div className="order-items-card">
            <h4>Items Ordered</h4>
            <ul className="order-items-list">
              {result.items.map((item, i) => (
                <li key={i} className="order-item-line">
                  <span>{item.name} × {item.qty}</span>
                  <strong>${(item.price * item.qty).toFixed(2)}</strong>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
