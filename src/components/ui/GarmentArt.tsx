import type { GarmentKind, PrintStyle } from "@/lib/catalog/types";
import { renderGarment } from "@/lib/art/garment";

interface GarmentArtProps {
  kind: GarmentKind;
  print: PrintStyle;
  seed: string;
  palette: { photo?: string; fabric: string; print: string; accent: string };
  id: string;
  variant?: "front" | "back";
  className?: string;
  /** Rótulo acessível; quando omitido o SVG fica decorativo. */
  alt?: string;
}

/**
 * Renderiza a arte vetorial da peça. Server Component por padrão — o SVG
 * resultante é estático e determinístico, sem custo de hidratação.
 */
export default function GarmentArt({
  kind,
  print,
  seed,
  palette,
  id,
  variant = "front",
  className,
  alt,
}: GarmentArtProps) {
  if (palette.photo) {
    return (
      <div className={className} style={{ width: "100%", height: "100%" }}>
        <img src={palette.photo} alt={alt ?? ""} loading="lazy" decoding="async"
          style={{ width: "100%", height: "100%", objectFit: "contain", mixBlendMode: "multiply" }} />
      </div>
    );
  }
  const svg = renderGarment({ kind, print, seed, palette, id, variant });
  return (
    <div
      className={className}
      style={{ width: "100%", height: "100%" }}
      role={alt ? "img" : undefined}
      aria-label={alt}
      aria-hidden={alt ? undefined : true}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
