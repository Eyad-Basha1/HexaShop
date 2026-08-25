import type { Metadata } from "next";
import PageHeading from "@/components/PageHeading/PageHeading";
import FavoritesList from "./components/FavoritesList";

export const metadata: Metadata = {
  title: "Hexashop - My Favorites",
};

export default function FavoritesPage() {
  return (
    <>
      <PageHeading
        title="My Favorites"
        subtitle="Your saved products, ready when you are."
      />
      <section className="section" id="favorites">
        <div className="container">
          <FavoritesList />
        </div>
      </section>
    </>
  );
}
