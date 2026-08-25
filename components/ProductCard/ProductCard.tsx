"use client";

import Link from "next/link";
import FavoriteButton from "@/components/FavoriteButton/FavoriteButton";

export default function ProductCard({
  product,
  showStars = true,
}: {
  product: any;
  showStars?: boolean;
}) {
  return (
    <div className="item">
      <div className="thumb">
        <FavoriteButton
          id={product.id}
          name={product.name}
          image={product.image}
          price={product.price}
          category={product.category}
        />
        <div className="hover-content">
          <ul>
            <li>
              <Link href={`/product/${product.id}`}>
                <i className="fa fa-eye"></i>
              </Link>
            </li>
            <li>
              <Link href={`/product/${product.id}`}>
                <i className="fa fa-star"></i>
              </Link>
            </li>
            <li>
              <Link href={`/product/${product.id}`}>
                <i className="fa fa-shopping-cart"></i>
              </Link>
            </li>
          </ul>
        </div>
        <Link href={`/product/${product.id}`}>
          <img src={product.image} alt={product.name} />
        </Link>
      </div>
      <div className="down-content">
        {showStars && (
          <ul className="stars">
            <li><i className="fa fa-star"></i></li>
            <li><i className="fa fa-star"></i></li>
            <li><i className="fa fa-star"></i></li>
            <li><i className="fa fa-star"></i></li>
            <li><i className="fa fa-star"></i></li>
          </ul>
        )}
        <Link href={`/product/${product.id}`}>
          <h4>{product.name}</h4>
        </Link>
        <span>${product.price.toFixed(2)}</span>
      </div>
    </div>
  );
}
