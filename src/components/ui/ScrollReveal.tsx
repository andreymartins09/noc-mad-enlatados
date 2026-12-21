"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Observador global de revelação: qualquer elemento com [data-reveal] ou
 * [data-rule-grow] ganha a classe .is-in ao entrar na viewport.
 * Reexecuta a cada mudança de rota.
 */
export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal], [data-rule-grow]"),
    );

    if (reduce || !("IntersectionObserver" in window)) {
      nodes.forEach((n) => n.classList.add("is-in"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 },
    );

    nodes.forEach((n) => {
      if (n.getBoundingClientRect().top < window.innerHeight * 0.92) {
        n.classList.add("is-in");
      } else {
        io.observe(n);
      }
    });

    return () => io.disconnect();
  }, [pathname]);

  return null;
}
