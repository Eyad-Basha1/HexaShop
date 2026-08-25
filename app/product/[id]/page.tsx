import { notFound } from "next/navigation";
import Link from "next/link";
import PageHeading from "@/components/PageHeading/PageHeading";
import ProductCard from "@/components/ProductCard/ProductCard";
import FavoriteButton from "@/components/FavoriteButton/FavoriteButton";
import ProductOptions from "./components/ProductOptions";
import { getProductById, products } from "@/data/products";

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProductById(id);
  return {
    title: product
      ? `Hexashop - ${product.name}`
      : "Hexashop - Product",
  };
}

export default async function SingleProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  const related = products
    .filter(
      (p) => p.category === product.category && p.id !== product.id
    )
    .slice(0, 3);

  return (
    <>
      <PageHeading
        title={product.name}
        subtitle="View details, pricing, and related products"
      />

      <section className="section" id="product">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              <div className="left-images">
                <img src={product.image} alt={product.name} />
              </div>
            </div>
            <div className="col-lg-4">
              <div className="right-content">
                <div className="product-title-row">
                  <h4>{product.name}</h4>
                  <FavoriteButton
                    id={product.id}
                    name={product.name}
                    image={product.image}
                    price={product.price}
                    category={product.category}
                  />
                </div>
                <span className="price">
                  ${product.price.toFixed(2)}
                </span>
                <ul className="stars">
                  <li>
                    <i className="fa fa-star"></i>
                  </li>
                  <li>
                    <i className="fa fa-star"></i>
                  </li>
                  <li>
                    <i className="fa fa-star"></i>
                  </li>
                  <li>
                    <i className="fa fa-star"></i>
                  </li>
                  <li>
                    <i className="fa fa-star"></i>
                  </li>
                </ul>
                <span>{product.description}</span>
                <div className="quote">
                  <i className="fa fa-quote-left"></i>
                  <p>
                    Free shipping on orders over $100. Easy 30-day returns.
                  </p>
                </div>
                <ProductOptions product={product} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section" id="product-related">
          <div className="container">
            <div className="row">
              <div className="col-lg-12">
                <div className="related-heading-row">
                  <div className="section-heading">
                    <h2>You May Also Like</h2>
                    <span>
                      More from the {product.category} collection.
                    </span>
                  </div>
                  <div className="main-border-button dark-button">
                    <Link href={`/${product.category}`}>View All</Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="container">
            <div className="product-grid related-products">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} showStars={false} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
