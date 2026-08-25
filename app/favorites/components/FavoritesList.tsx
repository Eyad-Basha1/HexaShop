"use client";

import Link from "next/link";
import { useFavorites } from "@/components/Favorites/FavoritesContext";
import { useCart } from "@/components/Cart/CartContext";

export default function FavoritesList() {
  const { items, removeItem, clear } = useFavorites();
  const { addItem } = useCart();

  if (items.length === 0) {
    return (
      <div className="cart-empty">
        <i className="fa fa-heart-o"></i>
        <h4>No favorites yet</h4>
        <p>Browse products and tap the heart icon to save items here.</p>
        <div className="main-border-button dark-button">
          <Link href="/products">Explore Products</Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <ul className="fav-list">
        {items.map((item) => (
          <li key={item.id} className="fav-item">
            <Link href={`/product/${item.id}`} className="fav-item-image">
              <img src={item.image} alt={item.name} />
            </Link>

            <div className="fav-item-info">
              <Link href={`/product/${item.id}`}>
                <h4>{item.name}</h4>
              </Link>
              <span className="fav-item-category">{item.category}</span>
            </div>

            <span className="fav-item-price">
              ${item.price.toFixed(2)}
            </span>

            <button
              type="button"
              className="fav-add-cart"
              onClick={() =>
                addItem({
                  id: item.id,
                  name: item.name,
                  image: item.image,
                  price: item.price,
                  qty: 1,
                })
              }
            >
              <i className="fa fa-shopping-cart"></i> Add To Cart
            </button>

            <button
              type="button"
              className="fav-item-remove"
              aria-label={`Remove ${item.name}`}
              onClick={() => removeItem(item.id)}
            >
              <i className="fa fa-close"></i>
            </button>
          </li>
        ))}
      </ul>

      <div className="fav-footer">
        <div className="main-border-button dark-button">
          <a href="#" onClick={(e) => { e.preventDefault(); clear(); }}>
            Clear All
          </a>
        </div>
        <div className="main-border-button dark-button">
          <Link href="/products">Continue Shopping</Link>
        </div>
      </div>
    </>
  );
}
