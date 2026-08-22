import PageHeading from "@/components/PageHeading/PageHeading";
import ProductGrid from "@/components/ProductGrid/ProductGrid";
import Subscribe from "@/components/Subscribe/Subscribe";
import { getProductsByCategory } from "@/data/products";

export const metadata = {
  title: "Hexashop - Men's Collection",
};

export default function MenPage() {
  const products = getProductsByCategory("men");

  return (
    <>
      <PageHeading
        title="Men's Collection"
        subtitle="Explore the latest styles curated for men"
      />
      <ProductGrid
        id="men"
        title="Men's Latest"
        subtitle="Curated picks from our freshest men's arrivals."
        products={products}
      />
      <Subscribe />
    </>
  );
}
