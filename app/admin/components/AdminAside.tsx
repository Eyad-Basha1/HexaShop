"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/admin", label: "Dashboard", icon: "fa-tachometer" },
  { href: "/admin/products", label: "Products", icon: "fa-cube" },
];

export default function AdminAside() {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);

  return (
    <aside className="admin-aside">
      <div className="admin-aside-brand">Hexashop Admin</div>
      <nav className="admin-aside-nav">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={isActive(link.href) ? "active" : ""}
          >
            <i className={`fa ${link.icon}`}></i>
            {link.label}
          </Link>
        ))}
      </nav>
      <div className="admin-aside-footer">
        <Link href="/">View Store</Link>
      </div>
    </aside>
  );
}
