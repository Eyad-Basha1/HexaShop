# Hexashop — Next.js Front-End

A responsive front-end rebuild of the "Hexashop" ecommerce HTML template using
**Next.js (App Router)** and React components. Same visual design as the
original template, but now every section is a real route and the
Header / Navbar / Footer are shared, reusable components.

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

To build for production:

```bash
npm run build
npm run start
```

## Project structure

```
app/
  layout.js             Root layout — loads all stylesheets, renders <Header/> + <Footer/> on every page
  page.js                Home page ("/")
  men/page.js             Men's collection    ("/men")
  women/page.js           Women's collection  ("/women")
  kids/page.js            Kid's collection    ("/kids")
  products/page.js        All products        ("/products")
  product/[id]/page.js    Single product page ("/product/men-1", etc.)
  about/page.js           About Us page       ("/about")
  contact/page.js         Contact page        ("/contact")

components/
  Header.jsx             Sticky site header (wraps Navbar)
  Navbar.jsx              Nav links + mobile menu toggle + submenu ("Pages") toggle
  Footer.jsx              Site footer, shown on every page
  ProductCard.jsx          Single product card
  ProductGrid.jsx          Responsive product grid + section heading
  PageHeading.jsx           Page banner used on inner pages
  Subscribe.jsx              Newsletter subscribe block

data/
  products.js             Central product data (id, name, price, category, image, description)

public/assets/
  css/                    Original Hexashop/Bootstrap/Font Awesome stylesheets, plus custom-overrides.css
  images/                  Product & site images
  fonts/                    Icon fonts
```

## Notes

- Clicking **Men's / Women's / Kid's** in the navbar routes to `/men`,
  `/women`, `/kids` — real Next.js pages, not scroll anchors.
- The Header and Footer are rendered once in `app/layout.js`, so they appear
  automatically on every route without repeating code.
- The original jQuery-based Owl Carousel product sliders were replaced with a
  plain responsive CSS grid (`.product-grid` in
  `public/assets/css/custom-overrides.css`) so the storefront works and looks
  good on any screen size without a jQuery dependency.
- Product data lives in `data/products.js` — add, edit, or remove entries
  there and every page (home previews, category pages, `/products`, and
  `/product/[id]`) updates automatically.
- This is a front-end only build: the "Add to Cart" and newsletter forms are
  wired up in the UI but don't call a real backend yet.
