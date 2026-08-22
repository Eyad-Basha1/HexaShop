import PageHeading from "@/components/PageHeading/PageHeading";
import ProductGrid from "@/components/ProductGrid/ProductGrid";
import Subscribe from "@/components/Subscribe/Subscribe";
import { getProductsByCategory } from "@/data/products";

export const metadata = {
  title: "Hexashop - Kid's Collection",
};

export default function KidsPage() {
  const products = getProductsByCategory("kids");

  return (
    <>
      <PageHeading
        title="Kid's Collection"
        subtitle="Fun and comfortable styles for the little ones"
      />
      <ProductGrid
        id="kids"
        title="Kid's Latest"
        subtitle="Comfortable and fun picks for the little ones."
        products={products}
      />
      <Subscribe />
    </>
  );
}
