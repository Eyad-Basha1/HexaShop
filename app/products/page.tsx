import PageHeading from "@/components/PageHeading/PageHeading";
import ProductCard from "@/components/ProductCard/ProductCard";
import Subscribe from "@/components/Subscribe/Subscribe";
import { products } from "@/data/products";

export const metadata = {
  title: "Hexashop - All Products",
};

export default function ProductsPage() {
  return (
    <>
      <PageHeading
        title="Check Our Products"
        subtitle="Browse our full collection of products"
      />

      <section className="section" id="products">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="section-heading">
                <h2>Our Latest Products</h2>
                <span>Check out all of our products.</span>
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

      <Subscribe />
    </>
  );
}
