"use client";

import { useFavorites } from "@/components/Favorites/FavoritesContext";

export default function FavoriteButton({
  id,
  name,
  image,
  price,
  category,
}: {
  id: string;
  name: string;
  image: string;
  price: number;
  category: string;
}) {
  const { hasFavorite, toggle } = useFavorites();
  const isFav = hasFavorite(id);

  return (
    <button
      type="button"
      className={`favorite-btn ${isFav ? "active" : ""}`}
      aria-label={isFav ? "Remove from favorites" : "Add to favorites"}
      onClick={() => toggle({ id, name, image, price, category })}
    >
      <i className={`fa ${isFav ? "fa-heart" : "fa-heart-o"}`}></i>
    </button>
  );
}
