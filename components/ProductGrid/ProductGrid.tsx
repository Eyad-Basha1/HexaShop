import ProductCard from "../ProductCard/ProductCard";

export default function ProductGrid({
  id,
  title,
  subtitle,
  products,
}: {
  id: string;
  title: string;
  subtitle: string;
  products: any[];
}) {
  return (
    <section className="section" id={id}>
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="section-heading">
              <h2>{title}</h2>
              <span>{subtitle}</span>
            </div>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
