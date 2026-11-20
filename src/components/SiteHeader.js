"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { HOME_NAV, NAV_ORDER, publishedPages } from "../data/site";

const LINKS = [
  ...HOME_NAV.map((n) => ({ key: n.id, href: `/#${n.id}`, label: n.label })),
  ...publishedPages.map((p) => ({ key: p.slug, href: `/${p.slug}`, label: p.label })),
].sort((a, b) => NAV_ORDER.indexOf(a.key) - NAV_ORDER.indexOf(b.key));

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 980) setMobileOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const close = () => setMobileOpen(false);

  return (
    <>
      <header className={`sd-header ${scrolled ? "scrolled" : ""}`} data-testid="site-header">
        <div className="nav">
          <Link href="/" className="brand" onClick={close} data-testid="brand-link">
            <img
              src="/logo.png"
              alt="Słowa Doskonale — korekta i redakcja tekstów"
              className="brand-logo"
            />
          </Link>
          <nav className="nav-links" aria-label="Główna nawigacja">
            {LINKS.map((l) => (
              <Link key={l.key} href={l.href} data-testid={`nav-${l.key}`}>
                {l.label}
              </Link>
            ))}
          </nav>
          <button
            className="hamburger"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Otwórz menu"
            data-testid="mobile-menu-toggle"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>
      <div className={`mobile-panel ${mobileOpen ? "open" : ""}`} data-testid="mobile-panel">
        {LINKS.map((l) => (
          <Link key={l.key} href={l.href} onClick={close} data-testid={`mobile-nav-${l.key}`}>
            {l.label}
          </Link>
        ))}
      </div>
    </>
  );
}
