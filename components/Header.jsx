"use client";

import { Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { siteConfig } from "../lib/site";

const navLinks = [
  { href: "/#articles", label: "Articles" },
  { href: "/#clusters", label: "Topics" },
  { href: "/#service-area", label: "Service Area" },
  { href: "/#contact", label: "Contact" },
];

export default function Header({ solid = false }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(solid);

  useEffect(() => {
    if (solid) {
      setScrolled(true);
      return undefined;
    }

    const syncHeader = () => setScrolled(window.scrollY > 18);
    syncHeader();
    window.addEventListener("scroll", syncHeader, { passive: true });
    return () => window.removeEventListener("scroll", syncHeader);
  }, [solid]);

  return (
    <header
      className={`site-header${scrolled ? " scrolled" : ""}${menuOpen ? " menu-open" : ""}`}
      data-header
    >
      <a className="brand" href={siteConfig.mainUrl} aria-label="HAARSH KLEAN home">
        <img className="brand-mark" src={siteConfig.logoUrl} alt="" width="64" height="64" />
        <span className="brand-wordmark">{siteConfig.brand}</span>
      </a>

      <nav className="main-nav" aria-label="Primary navigation">
        {navLinks.map((link) => (
          <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
            {link.label}
          </Link>
        ))}
      </nav>

      <a className="quote-link" href={`tel:${siteConfig.phone}`}>
        <span>Get Free Quote</span>
        <Phone />
      </a>

      <button
        className="nav-toggle"
        type="button"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
    </header>
  );
}
