"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { collections } from "@/lib/catalog/collections";
import { productsByCollection } from "@/lib/catalog/queries";
import GarmentArt from "@/components/ui/GarmentArt";
import { formatBRL } from "@/lib/catalog/format";

/**
 * Lookbook interativo: rolagem horizontal com peças flutuando.
 * Mistura de editorial de revista e galeria WebGL.
 */
export default function LookbookContent() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  // Peças curadas para o lookbook
  const slides = collections.slice(0, 4).map((col) => ({
    col,
    mainProduct: productsByCollection(col.id)[0],
    accentProduct: productsByCollection(col.id)[1],
  }));

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const onScroll = () => {
      const idx = Math.round(el.scrollLeft / window.innerWidth);
      setActiveIdx(idx);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="lookbook">
      <div className="lookbook__rail" ref={scrollRef}>
        {slides.map((s, i) => (
          <section className="lb-slide" key={s.col.id}>
            <div className="lb-slide__bg" aria-hidden="true" />

            <div className="lb-slide__content shell">
              <div className="lb-slide__info">
                <span className="kicker">{s.col.year}</span>
                <h2 className="display lb-slide__title">{s.col.title}</h2>
                <p className="lb-slide__desc display--serif">{s.col.statement}</p>
                <Link href={`/colecoes/${s.col.slug}`} className="btn btn--blue">
                  <span>Ver coleção</span>
                </Link>
              </div>

              <div className="lb-slide__stage">
                {/* Peça principal flutuante */}
                {s.mainProduct && (
                  <Link
                    href={`/produto/${s.mainProduct.slug}`}
                    className="lb-garment lb-garment--main"
                    data-cursor="ver peça"
                  >
                    <div className="lb-garment__art">
                      <GarmentArt
                        kind={s.mainProduct.kind}
                        print={s.mainProduct.print}
                        seed={s.mainProduct.slug}
                        palette={s.mainProduct.colorway}
                        id={`lb-main-${s.mainProduct.id}`}
                      />
                    </div>
                    <div className="lb-garment__info">
                      <p className="label">{s.mainProduct.name}</p>
                      <p className="tabular">{formatBRL(s.mainProduct.price)}</p>
                    </div>
                  </Link>
                )}

                {/* Peça de apoio flutuante */}
                {s.accentProduct && (
                  <Link
                    href={`/produto/${s.accentProduct.slug}`}
                    className="lb-garment lb-garment--accent"
                    data-cursor="ver peça"
                  >
                    <div className="lb-garment__art">
                      <GarmentArt
                        kind={s.accentProduct.kind}
                        print={s.accentProduct.print}
                        seed={s.accentProduct.slug}
                        palette={s.accentProduct.colorway}
                        id={`lb-acc-${s.accentProduct.id}`}
                      />
                    </div>
                    <div className="lb-garment__info">
                      <p className="label">{s.accentProduct.name}</p>
                    </div>
                  </Link>
                )}

                {/* Elementos de design abstratos */}
                <div className="lb-shape lb-shape--1" aria-hidden="true">
                  {s.col.title}
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      <nav className="lookbook__nav" aria-label="Progresso do Lookbook">
        <div className="lb-dots">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              className={`lb-dot${activeIdx === i ? " is-on" : ""}`}
              onClick={() =>
                scrollRef.current?.scrollTo({
                  left: i * window.innerWidth,
                  behavior: "smooth",
                })
              }
              aria-label={`Ir para coleção ${i + 1}`}
              aria-pressed={activeIdx === i}
            />
          ))}
        </div>
      </nav>

      <div className="lookbook__hint kicker" aria-hidden="true">
        Arraste para o lado
      </div>
    </div>
  );
}
