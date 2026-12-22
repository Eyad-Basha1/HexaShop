# HexaShop

A storefront built with **Next.js 16 (App Router)** and **TypeScript**: 15 routes, a cart and a checkout that works out shipping and tax, favorites, and an admin area for managing products.

**Live:** https://hexashop-tau.vercel.app

## Routes

| Route | Page |
| --- | --- |
| `/` | Home |
| `/men`, `/women`, `/kids` | Category pages |
| `/products` | All products |
| `/product/[id]` | Product page with colour and size options |
| `/favorites` | Saved products |
| `/cart` | Cart |
| `/checkout` | Shipping details, payment form, order summary |
| `/order` | Order confirmation |
| `/about`, `/contact` | Static pages |
| `/admin` | Admin dashboard |
| `/admin/login` | Admin login |
| `/admin/products` | Product management |

## Stack

- Next.js 16.3.1 (App Router), React 19, TypeScript
- Product data in `data/products.tsx`
- Cart and favorites in React contexts, kept in `localStorage`
- Admin product edits in `components/admin/AdminProductsContext.tsx`
- Styling: the original Hexashop / Bootstrap / Font Awesome stylesheets under `public/assets/css`, plus `custom-overrides.css`

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

Production build:

```bash
npm run build
npm run start
```

## Admin area (demo)

The admin area is a **demo, not a secured back office**.

- **Demo login: `demo@hexashop.dev` / `demo1234`** — it is filled in on the login page on purpose.
- `proxy.ts` redirects `/admin/*` to the login page when the `admin-session` cookie is missing. That cookie is not signed or verified, so this is a UI gate, not real authentication: no user store, no password hashing, and the only role check is the comparison in `lib/auth.ts`.
- Treat it as a way to click through the admin screens. Don't put real data behind it.
- If you deploy your own copy and want a private login as well, set `ADMIN_EMAIL`, `ADMIN_PASSWORD` and `ADMIN_ROLE` as environment variables. The demo login keeps working alongside it.

## Notes

- This is a front-end project: there is no backend or database. Products come from `data/products.tsx`; cart, favorites and admin edits live in the browser.
- The Header and Footer are rendered once in `app/layout.tsx` and shared by every route.
- Product data lives in one file, so editing `data/products.tsx` updates the home previews, the category pages, `/products` and `/product/[id]`.
