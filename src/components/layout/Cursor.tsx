"use client";

import { useEffect, useRef } from "react";

/**
 * Cursor contextual. Estados:
 *  - padrão      (ponto + anel)
 *  - link        (anel maior em links/botões)
 *  - label       (anel com texto, via data-cursor)
 *  - drag        (retângulo, via data-cursor-drag)
 *  - hidden      (sobre vídeo/canvas imersivo, via data-cursor-hidden)
 *
 * Não é renderizado em dispositivos de toque.
 */
export default function Cursor() {
  const root = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    document.body.classList.add("has-custom-cursor");

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ringPos = { ...target };
    const dotPos = { ...target };
    let raf = 0;

    const tick = () => {
      dotPos.x += (target.x - dotPos.x) * 0.42;
      dotPos.y += (target.y - dotPos.y) * 0.42;
      ringPos.x += (target.x - ringPos.x) * 0.16;
      ringPos.y += (target.y - ringPos.y) * 0.16;
      if (dot.current)
        dot.current.style.transform = `translate3d(${dotPos.x}px, ${dotPos.y}px, 0)`;
      if (ring.current)
        ring.current.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
    };

    const setState = (state: string, text?: string) => {
      if (!root.current) return;
      root.current.dataset.state = state;
      if (label.current && text !== undefined) label.current.textContent = text;
    };

    const resolve = (el: HTMLElement | null) => {
      if (!(el instanceof Element)) return setState("default");
      if (el.closest("[data-cursor-hidden]")) return setState("hidden");
      if (el.closest("[data-cursor-drag]"))
        return setState("drag", el.closest<HTMLElement>("[data-cursor-drag]")?.dataset.cursorDrag ?? "arraste");
      const labelled = el.closest<HTMLElement>("[data-cursor]");
      if (labelled?.dataset.cursor) return setState("label", labelled.dataset.cursor);
      if (el.closest("a, button, [role='button'], input, select, textarea, label"))
        return setState("link");
      setState("default");
    };

    const onOver = (e: PointerEvent) => resolve(e.target as HTMLElement);
    const onDown = () => {
      if (root.current) root.current.dataset.pressed = "true";
    };
    const onUp = () => {
      if (root.current) root.current.dataset.pressed = "false";
    };
    const onLeave = () => setState("hidden");
    const onEnter = (e: PointerEvent) => resolve(e.target as HTMLElement);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.addEventListener("pointerleave", onLeave);
    document.addEventListener("pointerenter", onEnter as EventListener);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("pointerenter", onEnter as EventListener);
      document.body.classList.remove("has-custom-cursor");
    };
  }, []);

  return (
    <div ref={root} className="cursor" data-state="hidden" aria-hidden="true">
      <div ref={ring} className="cursor__ring">
        <span ref={label} className="cursor__label" />
      </div>
      <div ref={dot} className="cursor__dot" />
    </div>
  );
}
