"use client";

import Link from "next/link";
import { useCart } from "@/components/Cart/CartContext";

export default function CartList() {
  const { items, count, total, updateQty, removeItem, clear } = useCart();

  if (count === 0) {
    return (
      <div className="cart-empty">
        <i className="fa fa-shopping-cart"></i>
        <h4>Your cart is empty</h4>
        <p>Browse our collections and find something you love.</p>
        <div className="main-border-button dark-button">
          <Link href="/products">Continue Shopping</Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <ul className="cart-list">
        {items.map((item) => {
          const variantLabel = [item.color, item.size]
            .filter(Boolean)
            .join(" / ");

          return (
            <li key={item.key} className="cart-item">
              <Link
                href={`/product/${item.id}`}
                className="cart-item-image"
              >
                <img src={item.image} alt={item.name} />
              </Link>

              <div className="cart-item-info">
                <Link href={`/product/${item.id}`}>
                  <h4>{item.name}</h4>
                </Link>
                {variantLabel && (
                  <span className="cart-item-variant">{variantLabel}</span>
                )}
              </div>

              <span className="cart-item-price">
                ${item.price.toFixed(2)}
              </span>

              <div className="quantity cart-qty">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => updateQty(item.key, item.qty - 1)}
                >
                  -
                </button>
                <span>{item.qty}</span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => updateQty(item.key, item.qty + 1)}
                >
                  +
                </button>
              </div>

              <strong className="cart-item-total">
                ${(item.price * item.qty).toFixed(2)}
              </strong>

              <button
                type="button"
                className="cart-item-remove"
                aria-label={`Remove ${item.name}`}
                onClick={() => removeItem(item.key)}
              >
                <i className="fa fa-close"></i>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="cart-footer">
        <div className="main-border-button dark-button">
          <a href="#" onClick={(e) => { e.preventDefault(); clear(); }}>
            Clear Cart
          </a>
        </div>

        <div className="cart-total">
          <h4>Total: ${total.toFixed(2)}</h4>
          <div className="main-border-button dark-button">
            <Link href="/checkout">Proceed To Checkout</Link>
          </div>
        </div>
      </div>
    </>
  );
}
