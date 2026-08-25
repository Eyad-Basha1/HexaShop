"use client";

import { useState } from "react";
import type { Product } from "@/data/products";
import { getVariantsForProduct } from "@/data/products";
import { useCart } from "@/components/Cart/CartContext";
import { useFavorites } from "@/components/Favorites/FavoritesContext";

export default function ProductOptions({ product }: { product: Product }) {
  const colors = getVariantsForProduct(product).colors;
  const sizes = getVariantsForProduct(product).sizes;
  const { addItem } = useCart();
  const { hasFavorite, toggle } = useFavorites();
  const isFav = hasFavorite(product.id);

  const [selectedColor, setSelectedColor] = useState<string>(
    colors[0]?.name ?? ""
  );
  const [selectedSize, setSelectedSize] = useState<string>(sizes[0] ?? "");
  const [added, setAdded] = useState(false);
  const [favFlash, setFavFlash] = useState(false);

  const handleAdd = () => {
    addItem({
      id: product.id,
      name: product.name,
      image: product.image,
      price: product.price,
      color: selectedColor || undefined,
      size: selectedSize || undefined,
      qty: 1,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const handleFav = () => {
    toggle({
      id: product.id,
      name: product.name,
      image: product.image,
      price: product.price,
      category: product.category,
    });
    setFavFlash(true);
    setTimeout(() => setFavFlash(false), 1500);
  };

  return (
    <div className="product-options">
      {colors.length > 0 && (
        <div className="option-group">
          <span className="option-label">
            Color: <strong>{selectedColor}</strong>
          </span>
          <ul className="color-swatches">
            {colors.map((c) => (
              <li key={c.name}>
                <button
                  type="button"
                  aria-label={`Select color ${c.name}`}
                  title={c.name}
                  className={selectedColor === c.name ? "selected" : ""}
                  style={{ backgroundColor: c.hex }}
                  onClick={() => setSelectedColor(c.name)}
                />
              </li>
            ))}
          </ul>
        </div>
      )}

      {sizes.length > 0 && (
        <div className="option-group">
          <span className="option-label">
            Size: <strong>{selectedSize}</strong>
          </span>
          <ul className="size-buttons">
            {sizes.map((s) => (
              <li key={s}>
                <button
                  type="button"
                  aria-pressed={selectedSize === s}
                  className={selectedSize === s ? "selected" : ""}
                  onClick={() => setSelectedSize(s)}
                >
                  {s}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="total">
        <h4>Total: ${product.price.toFixed(2)}</h4>
        <div className="total-buttons">
          <div className="main-border-button">
            <a href="#" onClick={(e) => { e.preventDefault(); handleAdd(); }}>
              {added ? "Added ✓" : "Add To Cart"}
            </a>
          </div>
          <div className="main-border-button dark-button fav-toggle-btn">
            <a href="#" onClick={(e) => { e.preventDefault(); handleFav(); }}>
              <i className={`fa ${isFav ? "fa-heart" : "fa-heart-o"}`}></i>
              {" "}{favFlash ? (isFav ? "Added ✓" : "Removed") : (isFav ? "In Favorites" : "Add To Favorites")}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
