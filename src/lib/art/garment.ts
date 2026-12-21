import type { GarmentKind, PrintStyle } from "@/lib/catalog/types";
import { buildPrint, type PrintPalette } from "./print";

export interface GarmentRenderInput {
  kind: GarmentKind;
  print: PrintStyle;
  seed: string;
  palette: PrintPalette;
  id: string;
  variant?: "front" | "back";
}

const VW = 600;
const VH = 700;

/* ============================================================================
   GEOMETRIA DAS PEÇAS
   Cada silhueta é uma única path fechada, desenhada à mão dentro de 600×700.
   A estampa é recortada por essa mesma path, garantindo que nunca "vaze".
   ========================================================================== */

interface KindGeometry {
  /** Path fechado da silhueta */
  d: string;
  /** Caixa onde a estampa é posicionada (frente) */
  print: { x: number; y: number; w: number; h: number };
  /** Ajuste opcional da estampa nas costas */
  printBack?: { x: number; y: number; w: number; h: number };
  /** Detalhes de costura / acabamento desenhados por cima */
  details?: string;
}

const GEO: Record<GarmentKind, KindGeometry> = {
  tee: {
    d: "M 220 110 L 120 165 L 70 265 L 130 322 L 168 290 L 168 622 L 432 622 L 432 290 L 470 322 L 530 265 L 480 165 L 380 110 C 350 168 250 168 220 110 Z",
    print: { x: 176, y: 196, w: 248, h: 292 },
    printBack: { x: 196, y: 156, w: 208, h: 232 },
    details: `
      <path d="M 155 300 C 172 330 190 352 240 358" />
      <path d="M 445 300 C 428 330 410 352 360 358" />
      <path d="M 168 596 L 432 596" opacity="0.55" />
      <path d="M 118 172 L 72 262" opacity="0.45" />
      <path d="M 482 172 L 528 262" opacity="0.45" />`,
  },
  babytee: {
    d: "M 235 128 L 152 176 L 108 262 L 162 310 L 194 284 L 194 520 L 406 520 L 406 284 L 438 310 L 492 262 L 448 176 L 365 128 C 342 176 258 176 235 128 Z",
    print: { x: 206, y: 200, w: 188, h: 232 },
    printBack: { x: 220, y: 168, w: 160, h: 190 },
    details: `
      <path d="M 182 288 C 198 316 214 332 258 338" />
      <path d="M 418 288 C 402 316 386 332 342 338" />
      <path d="M 194 498 L 406 498" opacity="0.55" />`,
  },
  shirt: {
    d: "M 258 104 L 196 132 L 126 258 L 176 300 L 206 226 L 206 640 L 394 640 L 394 226 L 424 300 L 474 258 L 404 132 L 342 104 L 330 150 L 270 150 Z",
    print: { x: 208, y: 210, w: 190, h: 300 },
    printBack: { x: 218, y: 200, w: 168, h: 280 },
    details: `
      <line x1="300" y1="150" x2="300" y2="628" stroke-dasharray="7 7" opacity="0.45" />
      <circle cx="262" cy="212" r="5" /><circle cx="338" cy="212" r="5" />
      <circle cx="262" cy="300" r="5" /><circle cx="338" cy="300" r="5" />
      <circle cx="262" cy="388" r="5" /><circle cx="338" cy="388" r="5" />
      <path d="M 196 140 L 258 112 L 270 150 L 206 176 Z" opacity="0.4" />
      <path d="M 404 140 L 342 112 L 330 150 L 394 176 Z" opacity="0.4" />`,
  },
  hoodie: {
    d: "M 226 148 L 118 196 L 66 300 L 130 348 L 172 306 L 168 640 L 432 640 L 428 306 L 470 348 L 534 300 L 482 196 L 374 148 L 360 196 L 240 196 Z",
    print: { x: 198, y: 300, w: 204, h: 240 },
    printBack: { x: 204, y: 268, w: 192, h: 226 },
    details: `
      <path d="M 240 190 C 236 96 262 58 300 58 C 338 58 364 96 360 190" opacity="0.9" />
      <path d="M 262 196 C 258 132 272 106 300 106 C 328 106 342 132 338 196" opacity="0.6" />
      <path d="M 286 200 L 286 300" /><path d="M 314 200 L 314 300" />
      <path d="M 226 396 L 374 396" opacity="0.5" />
      <path d="M 226 348 L 226 470" opacity="0.5" />
      <path d="M 374 348 L 374 470" opacity="0.5" />
      <path d="M 172 612 L 428 612" opacity="0.55" />`,
  },
  jersey: {
    d: "M 224 108 L 124 162 L 74 262 L 134 318 L 170 288 L 170 618 L 430 618 L 430 288 L 466 318 L 526 262 L 476 162 L 376 108 C 348 166 252 166 224 108 Z",
    print: { x: 180, y: 200, w: 240, h: 288 },
    printBack: { x: 200, y: 160, w: 200, h: 240 },
    details: `
      <path d="M 158 300 C 175 328 192 350 240 356" />
      <path d="M 442 300 C 425 328 408 350 360 356" />
      <path d="M 170 592 L 430 592" opacity="0.55" />
      <path d="M 170 360 L 430 360" opacity="0.35" />`,
  },
  pants: {
    d: "M 226 92 L 196 96 L 172 320 C 168 420 176 520 182 640 L 268 640 L 292 330 L 308 330 L 332 640 L 418 640 C 424 520 432 420 428 320 L 404 96 L 374 92 L 300 210 Z",
    print: { x: 226, y: 150, w: 148, h: 160 },
    printBack: { x: 232, y: 140, w: 136, h: 150 },
    details: `
      <path d="M 196 138 L 404 138" opacity="0.6" />
      <path d="M 300 140 L 300 330" opacity="0.7" />
      <path d="M 176 400 L 268 400" opacity="0.35" />
      <path d="M 332 400 L 424 400" opacity="0.35" />
      <circle cx="300" cy="160" r="6" opacity="0.6" />`,
  },
  shorts: {
    d: "M 226 120 L 198 124 L 176 330 L 178 442 L 272 442 L 292 300 L 308 300 L 328 442 L 422 442 L 424 330 L 402 124 L 374 120 L 300 224 Z",
    print: { x: 228, y: 158, w: 144, h: 130 },
    printBack: { x: 234, y: 150, w: 132, h: 122 },
    details: `
      <path d="M 198 166 L 402 166" opacity="0.6" />
      <path d="M 300 166 L 300 300" opacity="0.7" />
      <path d="M 180 226 L 268 226" opacity="0.35" />
      <path d="M 332 226 L 420 226" opacity="0.35" />`,
  },
  bag: {
    d: "M 138 216 L 462 216 L 448 600 L 152 600 Z",
    print: { x: 186, y: 268, w: 228, h: 250 },
    printBack: { x: 186, y: 268, w: 228, h: 250 },
    details: `
      <path d="M 212 216 C 212 118 388 118 388 216" stroke-width="14" opacity="0.95" />
      <path d="M 138 258 L 462 258" opacity="0.55" />
      <path d="M 152 566 L 448 566" opacity="0.45" />`,
  },
  cap: {
    d: "M 148 282 C 148 186 226 128 300 128 C 374 128 452 186 452 282 C 452 322 386 340 300 340 C 214 340 148 322 148 282 Z",
    print: { x: 240, y: 158, w: 120, h: 104 },
    printBack: { x: 240, y: 158, w: 120, h: 104 },
    details: `
      <path d="M 300 130 L 300 336" opacity="0.45" />
      <path d="M 206 160 C 250 200 350 200 394 160" opacity="0.45" />
      <circle cx="300" cy="132" r="7" opacity="0.6" />`,
  },
  sock: {
    d: "M 258 118 L 222 118 L 208 300 C 202 356 190 470 214 516 C 246 574 356 574 388 516 C 412 470 400 356 394 300 L 380 118 L 344 118 L 336 300 C 314 306 288 306 266 300 Z",
    print: { x: 236, y: 160, w: 128, h: 300 },
    printBack: { x: 236, y: 160, w: 128, h: 300 },
    details: `
      <path d="M 222 150 L 380 150" opacity="0.6" />
      <path d="M 226 178 L 376 178" opacity="0.4" />`,
  },
};

const KIND_LABEL: Record<GarmentKind, string> = {
  tee: "Camiseta",
  babytee: "Baby Tee",
  shirt: "Camisa",
  hoodie: "Moletom",
  jersey: "Jersey",
  pants: "Calça",
  shorts: "Bermuda",
  bag: "Bolsa",
  cap: "Boné",
  sock: "Acessório",
};

const KIND_LABEL_PL: Record<GarmentKind, string> = {
  tee: "Camisetas",
  babytee: "Baby Tees",
  shirt: "Camisas",
  hoodie: "Moletons",
  jersey: "Jerseys",
  pants: "Calças",
  shorts: "Bermudas",
  bag: "Bolsas",
  cap: "Bonés",
  sock: "Acessórios",
};

export const garmentLabel = (k: GarmentKind): string => KIND_LABEL[k];
export const garmentLabelPlural = (k: GarmentKind): string => KIND_LABEL_PL[k];

/** Escurece uma cor hexadecimal em direção ao preto (para sombras de dobra). */
function shade(hex: string, amount: number): string {
  const h = hex.replace("#", "");
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const num = parseInt(full, 16);
  const r = Math.max(0, Math.round(((num >> 16) & 255) * (1 - amount)));
  const g = Math.max(0, Math.round(((num >> 8) & 255) * (1 - amount)));
  const b = Math.max(0, Math.round((num & 255) * (1 - amount)));
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, "0")}`;
}

/**
 * Renderiza a peça completa como string SVG.
 * Determinístico — seguro para SSR (sem diferença entre servidor e cliente).
 */
export function renderGarment(input: GarmentRenderInput): string {
  const { kind, print, seed, palette, id, variant = "front" } = input;
  const geo = GEO[kind];
  const uid = `${kind}-${id}-${variant}`.replace(/[^a-zA-Z0-9_-]/g, "");
  const bodyId = `body-${uid}`;
  const clipId = `clip-${uid}`;
  const shadowId = `shadow-${uid}`;

  const box = variant === "back" && geo.printBack ? geo.printBack : geo.print;
  const sx = box.w / 400;
  const sy = box.h / 400;

  let printMarkup = "";
  try {
    const inner = buildPrint(print, `${seed}:${variant}`, palette);
    if (inner) {
      printMarkup = `<g transform="translate(${box.x} ${box.y}) scale(${sx.toFixed(4)} ${sy.toFixed(4)})">${inner}</g>`;
    }
  } catch {
    printMarkup = "";
  }

  return `<svg viewBox="0 0 ${VW} ${VH}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
  <defs>
    <path id="${bodyId}" d="${geo.d}" />
    <clipPath id="${clipId}"><use href="#${bodyId}" /></clipPath>
    <linearGradient id="${shadowId}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#000" stop-opacity="0.13" />
      <stop offset="42%" stop-color="#000" stop-opacity="0" />
      <stop offset="100%" stop-color="#000" stop-opacity="0.16" />
    </linearGradient>
  </defs>

  <use href="#${bodyId}" fill="${palette.fabric}" stroke="#12100e" stroke-width="3" stroke-linejoin="round" />
  <g clip-path="url(#${clipId})">
    ${printMarkup}
    <use href="#${bodyId}" fill="url(#${shadowId})" />
  </g>

  <g fill="none" stroke="${shade(palette.fabric, 0.55)}" stroke-width="2.2" stroke-linecap="round" opacity="0.55">
    ${geo.details ?? ""}
  </g>

  <use href="#${bodyId}" fill="none" stroke="#12100e" stroke-width="3" stroke-linejoin="round" />
</svg>`;
}

/** Versão em data-URI para uso em CSS/meta quando necessário. */
export function garmentDataUri(input: GarmentRenderInput): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(renderGarment(input))}`;
}
