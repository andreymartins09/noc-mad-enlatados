"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { primaryNav, shopByCategory } from "@/lib/nav";
import { useCart, cartCount } from "@/lib/store/cart";
import { categories } from "@/lib/catalog/categories";
import { categoryCounts } from "@/lib/catalog/queries";

const countMap = categoryCounts();

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lines = useCart((s) => s.lines);
  const openCart = useCart((s) => s.open);
  const count = cartCount(lines);
  const shopTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setShopOpen(false);
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle("is-locked", menuOpen);
    return () => document.body.classList.remove("is-locked");
  }, [menuOpen]);

  // Fecha mega-menu e menu mobile com Esc
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShopOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const enterShop = () => {
    if (shopTimer.current) clearTimeout(shopTimer.current);
    setShopOpen(true);
  };
  const leaveShop = () => {
    shopTimer.current = setTimeout(() => setShopOpen(false), 180);
  };

  const isHome = pathname === "/";

  return (
    <>
      <header
        className={`site-header${scrolled ? " is-scrolled" : ""}${isHome ? " is-over" : ""}`}
      >
        <div className="site-header__inner">
          <Link href="/" className="brand" aria-label="MAD Enlatados — início">
            <span className="brand__mark" aria-hidden="true">
              <svg viewBox="0 0 40 40" width="26" height="26" fill="none">
                <rect
                  x="1.2"
                  y="1.2"
                  width="37.6"
                  height="37.6"
                  stroke="currentColor"
                  strokeWidth="2.2"
                />
                <path
                  d="M8 30 L8 12 L14.5 21.5 L20 12 L20 30"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="square"
                />
                <path d="M24 12 L24 30 L33 30" stroke="currentColor" strokeWidth="2.2" />
              </svg>
            </span>
            <span className="brand__word">
              MAD<span className="brand__thin"> ENLATADOS</span>
            </span>
          </Link>

          <nav className="nav-desktop" aria-label="Navegação principal">
            <div className="nav-item" onMouseEnter={enterShop} onMouseLeave={leaveShop}>
              <button
                type="button"
                className={`nav-link nav-link--trigger${shopOpen ? " is-open" : ""}`}
                aria-expanded={shopOpen}
                aria-controls="megamenu"
                onClick={() => setShopOpen((v) => !v)}
              >
                Loja
                <svg
                  width="9"
                  height="9"
                  viewBox="0 0 9 9"
                  aria-hidden="true"
                  className="nav-link__caret"
                >
                  <path d="M1 3 L4.5 6.5 L8 3" stroke="currentColor" strokeWidth="1.4" fill="none" />
                </svg>
              </button>
            </div>
            {primaryNav.slice(1).map((l) => (
              <div className="nav-item" key={l.href}>
                <Link
                  href={l.href}
                  className={`nav-link${pathname.startsWith(l.href) ? " is-active" : ""}`}
                >
                  {l.label}
                </Link>
              </div>
            ))}
          </nav>

          <div className="header-tools">
            <Link href="/loja#busca" className="tool tool--search" aria-label="Buscar produtos">
              <svg width="17" height="17" viewBox="0 0 17 17" fill="none" aria-hidden="true">
                <circle cx="7" cy="7" r="5.2" stroke="currentColor" strokeWidth="1.6" />
                <path
                  d="M10.9 10.9 L15 15"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
              <span className="tool__text">Buscar</span>
            </Link>
            <button
              type="button"
              className="tool tool--cart"
              onClick={openCart}
              aria-label={`Abrir carrinho${count ? `, ${count} itens` : ", vazio"}`}
            >
              <span className="tool__text">Carrinho</span>
              <span className={`cart-badge${count ? " is-on" : ""}`} aria-hidden="true">
                {count.toString().padStart(2, "0")}
              </span>
            </button>
            <button
              type="button"
              className="tool tool--menu"
              onClick={() => setMenuOpen(true)}
              aria-label="Abrir menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <span className="burger" aria-hidden="true">
                <i /> <i /> <i />
              </span>
            </button>
          </div>
        </div>

        {/* Mega-menu */}
        <div
          id="megamenu"
          className={`megamenu${shopOpen ? " is-open" : ""}`}
          onMouseEnter={enterShop}
          onMouseLeave={leaveShop}
          aria-hidden={!shopOpen}
        >
          <div className="megamenu__inner">
            <div className="megamenu__col">
              <p className="kicker">Categorias</p>
              <ul className="megamenu__list">
                {categories.map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/loja?categoria=${c.slug}`}
                      className="megamenu__link"
                      tabIndex={shopOpen ? 0 : -1}
                    >
                      <span>{c.label}</span>
                      <span className="megamenu__count">{countMap[c.slug] ?? 0}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="megamenu__col">
              <p className="kicker">Atalhos</p>
              <ul className="megamenu__list">
                {shopByCategory.slice(0, 4).map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="megamenu__link" tabIndex={shopOpen ? 0 : -1}>
                      <span>{l.label}</span>
                      <span aria-hidden="true">↗</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="megamenu__promo">
              <p className="kicker">Destaque</p>
              <p className="megamenu__promoTitle">
                Selva
                <br />
                Cruel
              </p>
              <Link
                href="/colecoes/selva-cruel"
                className="megamenu__promoCta"
                tabIndex={shopOpen ? 0 : -1}
              >
                Ver coleção ↗
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Menu mobile */}
      <div
        id="mobile-menu"
        className={`mobile-menu${menuOpen ? " is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Menu de navegação"
        aria-hidden={!menuOpen}
      >
        <div className="mobile-menu__top">
          <span className="kicker">Menu</span>
          <button
            type="button"
            className="mobile-menu__close"
            onClick={() => setMenuOpen(false)}
            aria-label="Fechar menu"
            tabIndex={menuOpen ? 0 : -1}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path d="M2 2 L16 16 M16 2 L2 16" stroke="currentColor" strokeWidth="1.8" />
            </svg>
          </button>
        </div>
        <div className="mobile-menu__body">
          <p className="mobile-menu__group">Comprar</p>
          <ul className="mobile-menu__list">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/loja?categoria=${c.slug}`}
                  onClick={() => setMenuOpen(false)}
                  tabIndex={menuOpen ? 0 : -1}
                >
                  {c.label}
                  <span className="mobile-menu__count">{countMap[c.slug] ?? 0}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mobile-menu__group">Explorar</p>
          <ul className="mobile-menu__list mobile-menu__list--big">
            {primaryNav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => setMenuOpen(false)} tabIndex={menuOpen ? 0 : -1}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mobile-menu__foot">
            <Link href="/sobre" className="demo-flag" onClick={() => setMenuOpen(false)}>
              Projeto de demonstração — não oficial
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
