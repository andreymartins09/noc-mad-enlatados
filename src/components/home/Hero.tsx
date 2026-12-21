"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import HeroCanvas from "@/components/webgl/HeroCanvas";

const TICKER = [
  "COLEÇÃO SELVA CRUEL",
  "ESTAMPARIA ABERTA",
  "PEÇAS EM SÉRIE CURTA",
  "FEITO NO BRASIL",
];

export default function Hero() {
  const root = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const t = setTimeout(() => setReady(true), 60);
    return () => clearTimeout(t);
  }, []);

  // Parallax sutil das camadas tipográficas
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    let raf = 0;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;

    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const tick = () => {
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      el.style.setProperty("--hero-mx", cx.toFixed(4));
      el.style.setProperty("--hero-my", cy.toFixed(4));
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      ref={root}
      className={`hero${mounted && ready ? " is-ready" : ""}`}
      aria-labelledby="hero-title"
    >
      <div className="hero__canvasWrap" aria-hidden="true">
        <HeroCanvas />
      </div>

      <div className="hero__gridOverlay" aria-hidden="true" />

      <div className="hero__content shell">
        <div className="hero__topline">
          <p className="kicker hero__kicker">
            NOC × <span className="hero__kickerStrong">MAD ENLATADOS</span> · CONCEITO
          </p>
          <p className="kicker hero__kicker hero__kicker--right">
            STREETWEAR INDEPENDENTE · BRASIL
          </p>
        </div>

        <div className="hero__titleBlock">
          <p className="hero__eyebrow">
            <span className="hero__rule" aria-hidden="true" />
            Vol. 04 — 2026
          </p>

          <h1 id="hero-title" className="hero__title display">
            <span className="hero__word" data-word="1">
              <span>VESTIR</span>
            </span>
            <span className="hero__word hero__word--serif" data-word="2">
              <span className="display--serif">o</span>
            </span>
            <span className="hero__word" data-word="3">
              <span>RUÍDO</span>
            </span>
          </h1>

          <div className="hero__subRow">
            <p className="hero__sub">
              Uma experiência digital sobre estampa, cultura de rua e moda
              independente. Role para atravessar a coleção.
            </p>
            <div className="hero__actions">
              <Link href="/loja" className="btn" data-cursor="explorar">
                <span>Ver a loja</span>
              </Link>
              <Link href="/lookbook" className="btn btn--ghost">
                <span>Lookbook</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="hero__foot">
          <div className="hero__scroll" aria-hidden="true">
            <span className="hero__scrollLine" />
            <span className="kicker">Role</span>
          </div>
          <div className="hero__ticker" aria-hidden="true">
            <span className="hero__tickerInner">
              {TICKER.map((t, i) => (
                <span key={i}>
                  {t}
                  <span className="hero__tickerSep">✳</span>
                </span>
              ))}
            </span>
          </div>
          <p className="kicker hero__coords" aria-hidden="true">
            23°33′S 46°38′W
          </p>
        </div>
      </div>

      <div className="hero__noise" aria-hidden="true" />
    </section>
  );
}
