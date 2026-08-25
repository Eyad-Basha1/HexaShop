"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/components/Cart/CartContext";
import { useFavorites } from "@/components/Favorites/FavoritesContext";

const pagesLinks = [
  { href: "/about", label: "About Us" },
  { href: "/products", label: "Products" },
  { href: "/product/men-1", label: "Single Product" },
  { href: "/contact", label: "Contact Us" },
];

export default function Navbar({ scrolled }: { scrolled?: boolean }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const { count } = useCart();
  const { count: favCount } = useFavorites();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="main-nav">
      <a href="/" className="logo" onClick={closeMenu}>
        <img src="/assets/images/logo.png" alt="Hexashop logo" />
      </a>

      <ul className={`nav ${menuOpen ? "active" : ""}`}>
        <li>
          <Link href="/" className={isActive("/") ? "active" : ""} onClick={closeMenu}>
            Home
          </Link>
        </li>
        <li>
          <Link href="/men" className={isActive("/men") ? "active" : ""} onClick={closeMenu}>
            Men&apos;s
          </Link>
        </li>
        <li>
          <Link href="/women" className={isActive("/women") ? "active" : ""} onClick={closeMenu}>
            Women&apos;s
          </Link>
        </li>
        <li>
          <Link href="/kids" className={isActive("/kids") ? "active" : ""} onClick={closeMenu}>
            Kid&apos;s
          </Link>
        </li>
        <li className="submenu">
          <span>Pages</span>
          <ul>
            {pagesLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} onClick={closeMenu}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </li>
        <li>
          <Link href="/#explore" className={isActive("/#explore") ? "active" : ""} onClick={closeMenu}>
            Explore
          </Link>
        </li>
        <li>
          <Link href="/cart" className={isActive("/cart") ? "active" : ""} onClick={closeMenu}>
            Cart
            {count > 0 && (
              <span className="cart-badge">{count > 99 ? "99+" : count}</span>
            )}
          </Link>
        </li>
        <li>
          <Link href="/favorites" className={isActive("/favorites") ? "active" : ""} onClick={closeMenu}>
            <i className="fa fa-heart-o"></i>
            {favCount > 0 && (
              <span className="cart-badge">{favCount > 99 ? "99+" : favCount}</span>
            )}
          </Link>
        </li>
      </ul>

      <div
        className={`menu-trigger ${menuOpen ? "active" : ""}`}
        onClick={() => setMenuOpen((o) => !o)}
      >
        <span></span>
      </div>
    </nav>
  );
}
