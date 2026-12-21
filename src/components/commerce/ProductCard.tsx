"use client";

import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/lib/catalog/types";
import { formatBRL, discountPercent } from "@/lib/catalog/format";
import { categoryLabel } from "@/lib/catalog/categories";
import GarmentArt from "@/components/ui/GarmentArt";
import { useCart } from "@/lib/store/cart";

interface ProductCardProps {
  product: Product;
  /** Variante de apresentação */
  variant?: "grid" | "wide" | "tall";
  priority?: boolean;
}

export default function ProductCard({ product, variant = "grid" }: ProductCardProps) {
  const [side, setSide] = useState<"front" | "back" | null>(null);
  const [hover, setHover] = useState(false);
  const openCart = useCart((s) => s.open);
  const discount = product.compareAt ? discountPercent(product.price, product.compareAt) : 0;
  const shown = side ?? (hover && product.colorwayBack ? "back" : "front");

  return (
    <article
      className={`pcard pcard--${variant}${!product.available ? " is-sold" : ""}`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => {
        setHover(false);
        setSide(null);
      }}
    >
      <Link
        href={`/produto/${product.slug}`}
        className="pcard__media"
        data-side={shown}
        data-cursor="ver peça"
        aria-label={`${product.name} — ${formatBRL(product.price)}`}
      >
        <div className="pcard__art pcard__art--front">
          <GarmentArt
            kind={product.kind}
            print={product.print}
            seed={product.slug}
            palette={product.colorway}
            id={`card-${product.id}`}
            variant="front"
          />
        </div>
        {product.colorwayBack && (
          <div className="pcard__art pcard__art--back" aria-hidden="true">
            <GarmentArt
              kind={product.kind}
              print={product.print}
              seed={product.slug}
              palette={product.colorwayBack}
              id={`card-${product.id}`}
              variant="back"
            />
          </div>
        )}

        <div className="pcard__tags">
          {discount > 0 && <span className="pcard__tag pcard__tag--sale">−{discount}%</span>}
          {!product.available && <span className="pcard__tag">Esgotado</span>}
        </div>

        <div className="pcard__sideToggle" role="group" aria-label="Alternar fotos">
          <button
            type="button"
            className={`pcard__sideBtn${shown === "front" ? " is-on" : ""}`}
            onMouseEnter={() => setSide("front")}
            onFocus={() => setSide("front")}
            onClick={(e) => {
              e.preventDefault();
              setSide("front");
            }}
            aria-label="Ver foto 1"
            aria-pressed={shown === "front"}
          >
            Foto 1
          </button>
          {product.colorwayBack && (
            <button
              type="button"
              className={`pcard__sideBtn${shown === "back" ? " is-on" : ""}`}
              onMouseEnter={() => setSide("back")}
              onFocus={() => setSide("back")}
              onClick={(e) => {
                e.preventDefault();
                setSide("back");
              }}
              aria-label="Ver foto 2"
              aria-pressed={shown === "back"}
            >
              Foto 2
            </button>
          )}
        </div>
      </Link>

      <div className="pcard__info">
        <div className="pcard__row">
          <p className="pcard__cat label">{categoryLabel(product.category)}</p>
          <p className="pcard__price tabular">
            {product.compareAt && (
              <s className="pcard__was">{formatBRL(product.compareAt)}</s>
            )}
            {formatBRL(product.price)}
          </p>
        </div>
        <h3 className="pcard__name">
          <Link href={`/produto/${product.slug}`}>{product.name}</Link>
        </h3>
        <p className="pcard__color">{product.colorway.name}</p>

        <button
          type="button"
          className="pcard__quick"
          disabled={!product.available}
          onClick={() => {
            if (!product.available) return;
            const size = product.sizes[Math.floor(product.sizes.length / 2)] ?? product.sizes[0];
            const ok = useCart.getState().add({ slug: product.slug, size });
            if (ok) openCart();
          }}
          aria-label={
            product.available
              ? `Adicionar ${product.name} ao carrinho no tamanho padrão`
              : `${product.name} esgotado`
          }
        >
          {product.available ? "Adição rápida" : "Indisponível"}
        </button>
      </div>
    </article>
  );
}
