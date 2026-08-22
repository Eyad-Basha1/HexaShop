import { notFound } from "next/navigation";
import PageHeading from "@/components/PageHeading/PageHeading";
import ProductCard from "@/components/ProductCard/ProductCard";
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
                <h4>{product.name}</h4>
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
                <div className="total">
                  <h4>Total: ${product.price.toFixed(2)}</h4>
                  <div className="main-border-button">
                    <a href="#">Add To Cart</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="row">
              <div className="col-lg-6">
                <div className="section-heading">
                  <h2>You May Also Like</h2>
                  <span>More from the {product.category} collection.</span>
                </div>
              </div>
            </div>
          </div>
          <div className="container">
            <div className="product-grid">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
