import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import { CartProvider } from "@/components/Cart/CartContext";
import { FavoritesProvider } from "@/components/Favorites/FavoritesContext";
import "./globals.css";

export const metadata = {
  title: "Hexashop - Ecommerce Next.js Template",
  description: "Hexashop ecommerce storefront, rebuilt with Next.js and React components.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css?family=Poppins:100,200,300,400,500,600,700,800,900&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="/assets/css/bootstrap.min.css"
        />
        <link
          rel="stylesheet"
          href="/assets/css/font-awesome.css"
        />
        <link
          rel="stylesheet"
          href="/assets/css/templatemo-hexashop.css"
        />
        <link
          rel="stylesheet"
          href="/assets/css/flex-slider.css"
        />
        <link
          rel="stylesheet"
          href="/assets/css/owl-carousel.css"
        />
        <link
          rel="stylesheet"
          href="/assets/css/lightbox.css"
        />
        <link
          rel="stylesheet"
          href="/assets/css/custom-overrides.css"
        />
      </head>
      <body>
        <CartProvider>
          <FavoritesProvider>
            <Header />
            {children}
            <Footer />
          </FavoritesProvider>
        </CartProvider>
      </body>
    </html>
  );
}
