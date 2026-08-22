import Link from "next/link";

export default function ProductCard({ product }: { product: any }) {
  return (
    <div className="item">
      <div className="thumb">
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
        <Link href={`/product/${product.id}`}>
          <h4>{product.name}</h4>
        </Link>
        <span>${product.price.toFixed(2)}</span>
        <ul className="stars">
          <li><i className="fa fa-star"></i></li>
          <li><i className="fa fa-star"></i></li>
          <li><i className="fa fa-star"></i></li>
          <li><i className="fa fa-star"></i></li>
          <li><i className="fa fa-star"></i></li>
        </ul>
      </div>
    </div>
  );
}
