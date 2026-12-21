"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { useCart, cartCount, cartSubtotal } from "@/lib/store/cart";
import { formatBRL } from "@/lib/catalog/format";
import { productBySlug } from "@/lib/catalog/queries";
import GarmentArt from "@/components/ui/GarmentArt";

export default function CartDrawer() {
  const { lines, isOpen, close, remove, setQty, hydrated } = useCart();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const count = cartCount(lines);
  const subtotal = cartSubtotal(lines);

  useEffect(() => {
    document.body.classList.toggle("is-locked", isOpen);
    if (isOpen) closeRef.current?.focus();
    return () => document.body.classList.remove("is-locked");
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab" && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input, select, [tabindex]:not([tabindex="-1"])',
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, close]);

  return (
    <>
      <div
        className={`drawer-scrim${isOpen ? " is-open" : ""}`}
        onClick={close}
        aria-hidden="true"
      />
      <aside
        ref={panelRef}
        className={`cart-drawer${isOpen ? " is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Carrinho"
        aria-hidden={!isOpen}
      >
        <header className="cart-drawer__head">
          <div>
            <p className="kicker">Sua seleção</p>
            <h2 className="cart-drawer__title">
              Carrinho{" "}
              <span className="cart-drawer__count tabular">
                ({hydrated ? count.toString().padStart(2, "0") : "00"})
              </span>
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="cart-drawer__close"
            onClick={close}
            aria-label="Fechar carrinho"
            tabIndex={isOpen ? 0 : -1}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path d="M2 2 L16 16 M16 2 L2 16" stroke="currentColor" strokeWidth="1.7" />
            </svg>
          </button>
        </header>

        <div className="cart-drawer__body">
          {!hydrated ? (
            <div className="cart-empty">
              <p className="kicker">Carregando</p>
            </div>
          ) : lines.length === 0 ? (
            <div className="cart-empty">
              <p className="cart-empty__title display">Vazio</p>
              <p className="cart-empty__text">
                Nada por aqui ainda. Explore o catálogo e monte sua seleção.
              </p>
              <Link href="/loja" className="btn btn--ghost" onClick={close} tabIndex={isOpen ? 0 : -1}>
                <span>Ir para a loja</span>
              </Link>
            </div>
          ) : (
            <ul className="cart-lines">
              {lines.map((line) => {
                const product = productBySlug(line.slug);
                return (
                  <li className="cart-line" key={line.key}>
                    <div className="cart-line__art">
                      {product ? (
                        <GarmentArt
                          kind={product.kind}
                          print={product.print}
                          seed={product.slug}
                          palette={product.colorway}
                          id={`cart-${product.id}`}
                        />
                      ) : null}
                    </div>
                    <div className="cart-line__info">
                      <div className="cart-line__head">
                        <Link
                          href={`/produto/${line.slug}`}
                          className="cart-line__name"
                          onClick={close}
                          tabIndex={isOpen ? 0 : -1}
                        >
                          {line.name}
                        </Link>
                        <button
                          type="button"
                          className="cart-line__remove"
                          onClick={() => remove(line.key)}
                          aria-label={`Remover ${line.name} do carrinho`}
                          tabIndex={isOpen ? 0 : -1}
                        >
                          Remover
                        </button>
                      </div>
                      <p className="cart-line__meta label">
                        Tam. {line.size} · {formatBRL(line.price)}
                      </p>
                      <div className="qty">
                        <button
                          type="button"
                          onClick={() => setQty(line.key, line.qty - 1)}
                          aria-label={`Diminuir quantidade de ${line.name}`}
                          tabIndex={isOpen ? 0 : -1}
                        >
                          –
                        </button>
                        <span className="tabular" aria-live="polite">
                          {line.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => setQty(line.key, line.qty + 1)}
                          aria-label={`Aumentar quantidade de ${line.name}`}
                          tabIndex={isOpen ? 0 : -1}
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <p className="cart-line__total tabular">
                      {formatBRL(line.price * line.qty)}
                    </p>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {lines.length > 0 && (
          <footer className="cart-drawer__foot">
            <div className="cart-drawer__subtotal">
              <span className="label">Subtotal</span>
              <span className="cart-drawer__subtotalValue tabular">{formatBRL(subtotal)}</span>
            </div>
            <p className="cart-drawer__note">
              Frete e impostos calculados na etapa seguinte. Checkout meramente
              demonstrativo — nenhum pagamento é processado.
            </p>
            <Link
              href="/checkout"
              className="btn btn--block"
              onClick={close}
              tabIndex={isOpen ? 0 : -1}
            >
              <span>Ir para o checkout</span>
            </Link>
            <button
              type="button"
              className="cart-drawer__continue"
              onClick={close}
              tabIndex={isOpen ? 0 : -1}
            >
              Continuar comprando
            </button>
          </footer>
        )}
      </aside>
    </>
  );
}
