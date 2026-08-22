"use client";

import { useEffect, useState } from "react";
import Navbar from "../Navbar/Navbar";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`header-area ${scrolled ? "background-header header-sticky" : ""}`}
    >
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <Navbar scrolled={scrolled} />
          </div>
        </div>
      </div>
    </header>
  );
}
