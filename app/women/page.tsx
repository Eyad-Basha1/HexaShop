import PageHeading from "@/components/PageHeading/PageHeading";
import ProductGrid from "@/components/ProductGrid/ProductGrid";
import Subscribe from "@/components/Subscribe/Subscribe";
import { getProductsByCategory } from "@/data/products";

export const metadata = {
  title: "Hexashop - Women's Collection",
};

export default function WomenPage() {
  const products = getProductsByCategory("women");

  return (
    <>
      <PageHeading
        title="Women's Collection"
        subtitle="Discover trendy picks curated for women"
      />
      <ProductGrid
        id="women"
        title="Women's Latest"
        subtitle="Hand-picked styles from our newest women's collection."
        products={products}
      />
      <Subscribe />
    </>
  );
}
