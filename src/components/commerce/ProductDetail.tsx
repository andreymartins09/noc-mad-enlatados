"use client";

import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/lib/catalog/types";
import { formatBRL, discountPercent } from "@/lib/catalog/format";
import { categoryLabel } from "@/lib/catalog/categories";
import { collectionById } from "@/lib/catalog/collections";
import GarmentArt from "@/components/ui/GarmentArt";
import { useCart } from "@/lib/store/cart";
import ProductCard from "@/components/commerce/ProductCard";

interface ProductDetailProps {
  product: Product;
  related: Product[];
}

export default function ProductDetail({ product, related }: ProductDetailProps) {
  const [size, setSize] = useState<string>(product.sizes[2] ?? product.sizes[0]);
  const [side, setSide] = useState<"front" | "back">("front");
  const [added, setAdded] = useState(false);
  const openCart = useCart((s) => s.open);
  const add = useCart((s) => s.add);

  const collection = product.collectionIds[0] ? collectionById(product.collectionIds[0]) : undefined;
  const discount = product.compareAt ? discountPercent(product.price, product.compareAt) : 0;

  const handleAdd = () => {
    if (!product.available || !size) return;
    const ok = add({ slug: product.slug, size });
    if (ok) {
      setAdded(true);
      openCart();
      setTimeout(() => setAdded(false), 2400);
    }
  };

  return (
    <div className="section product-detail">
      <div className="shell">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Início</Link>
          <span aria-hidden="true">/</span>
          <Link href="/loja">Loja</Link>
          <span aria-hidden="true">/</span>
          <Link href={`/loja?categoria=${product.category}`}>
            {categoryLabel(product.category)}
          </Link>
          <span aria-hidden="true">/</span>
          <span>{product.name}</span>
        </nav>

        <div className="pdp-grid">
          {/* Coluna da arte (frente / costas) */}
          <div className="pdp-mediaWrap">
            <div className="pdp-media frame frame--ratio-tall">
              <div className={`pdp-art${side === "front" ? " is-on" : ""}`}>
                <GarmentArt
                  kind={product.kind}
                  print={product.print}
                  seed={product.slug}
                  palette={product.colorway}
                  id={`pdp-${product.id}`}
                  variant="front"
                  alt={`${product.name} (frente)`}
                />
              </div>
              {product.colorwayBack && (
                <div className={`pdp-art${side === "back" ? " is-on" : ""}`}>
                  <GarmentArt
                    kind={product.kind}
                    print={product.print}
                    seed={product.slug}
                    palette={product.colorwayBack}
                    id={`pdp-${product.id}`}
                    variant="back"
                    alt={`${product.name} (costas)`}
                  />
                </div>
              )}
            </div>

            {product.colorwayBack && (
              <div className="pdp-switcher" role="group" aria-label="Visualizar frente ou costas">
                <button
                  type="button"
                  className={`pdp-switchBtn${side === "front" ? " is-on" : ""}`}
                  onClick={() => setSide("front")}
                >
                  Frente
                </button>
                <button
                  type="button"
                  className={`pdp-switchBtn${side === "back" ? " is-on" : ""}`}
                  onClick={() => setSide("back")}
                >
                  Costas
                </button>
              </div>
            )}
          </div>

          {/* Coluna de informações e compra */}
          <div className="pdp-info">
            {collection && (
              <Link href={`/colecoes/${collection.slug}`} className="kicker ulink">
                {collection.title} · {collection.year}
              </Link>
            )}

            <h1 className="display pdp-title">{product.name}</h1>

            <div className="pdp-priceRow">
              <p className="pdp-price tabular">
                {product.compareAt && (
                  <s className="pdp-was">{formatBRL(product.compareAt)}</s>
                )}
                {formatBRL(product.price)}
              </p>
              {discount > 0 && <span className="pdp-saleTag">−{discount}% OFF</span>}
            </div>

            <p className="pdp-desc lede">{product.description}</p>

            <div className="pdp-sizes">
              <div className="pdp-sizesHead">
                <span className="label">Tamanho</span>
                <span className="pdp-selectedSize tabular">{size}</span>
              </div>
              <div className="pdp-sizeGrid" role="radiogroup" aria-label="Tamanhos disponíveis">
                {product.sizes.map((s) => (
                  <button
                    type="button"
                    key={s}
                    role="radio"
                    aria-checked={size === s}
                    className={`pdp-sizeBtn${size === s ? " is-on" : ""}`}
                    onClick={() => setSize(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="pdp-actions">
              <button
                type="button"
                className="btn btn--block"
                disabled={!product.available}
                onClick={handleAdd}
              >
                <span>
                  {!product.available
                    ? "Peça esgotada"
                    : added
                    ? "Adicionado ao carrinho ✓"
                    : "Adicionar ao carrinho"}
                </span>
              </button>
            </div>

            <div className="pdp-specs">
              <p className="kicker">Ficha técnica</p>
              <ul>
                {product.specs.map((spec, i) => (
                  <li key={i}>{spec}</li>
                ))}
              </ul>
            </div>

            <div className="pdp-demoNotice">
              <p className="demo-flag">Demonstração</p>
              <p className="pdp-demoText">
                Peça fictícia de demonstração. Nenhum pagamento real é processado.
              </p>
            </div>
          </div>
        </div>

        {/* Produtos relacionados */}
        {related.length > 0 && (
          <div className="pdp-related">
            <div className="pdp-relatedHead">
              <p className="kicker">Veja também</p>
              <h2 className="display" style={{ fontSize: "var(--step-2)" }}>
                Peças Relacionadas
              </h2>
            </div>
            <div className="shop-grid">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
