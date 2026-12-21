import type { PrintStyle } from "@/lib/catalog/types";
import { makeRng, type Rng } from "./seeded";

const S = 400; // lado do viewBox da estampa

export interface PrintPalette {
  print: string;
  accent: string;
  fabric: string;
}

/* ============================================================================
   PADRÕES DE ESTAMPA — todos procedurais e determinísticos por semente.
   Cada função devolve o miolo de um <svg viewBox="0 0 400 400">.
   ========================================================================== */

/** Meio-tom: retrato abstrato formado por pontos de tamanho variável. */
function halftone(rng: Rng, p: PrintPalette): string {
  const cols = 26;
  const step = S / cols;
  const cx = rng.range(160, 240);
  const cy = rng.range(170, 220);
  const blobs = [
    { x: cx, y: cy, r: rng.range(120, 150), w: 1 },
    { x: cx + rng.range(-60, 60), y: cy + rng.range(40, 80), r: rng.range(70, 100), w: 0.65 },
    { x: cx + rng.range(-90, 90), y: cy - rng.range(60, 100), r: rng.range(50, 80), w: 0.5 },
  ];
  let out = "";
  for (let y = step / 2; y < S; y += step) {
    for (let x = step / 2; x < S; x += step) {
      let density = 0;
      for (const b of blobs) {
        const d = Math.hypot(x - b.x, y - b.y) / b.r;
        density += Math.max(0, 1 - d) * b.w;
      }
      density += rng.range(-0.16, 0.16);
      density = Math.max(0, Math.min(1, density));
      if (density < 0.06) continue;
      const r = density * (step * 0.52);
      const fill = density > 0.62 ? p.print : p.accent;
      out += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(2)}" fill="${fill}"/>`;
    }
  }
  return out;
}

/** Linhas riso: ondulações paralelas com desalinhamento de cor. */
function risoLines(rng: Rng, p: PrintPalette): string {
  const count = rng.int(16, 22);
  const amp = rng.range(16, 40);
  const freq = rng.range(1.1, 2.4);
  const gap = S / count;
  const shift = rng.range(6, 16);
  const build = (offset: number, color: string, sw: number) => {
    let path = `M -20 ${(offset + 0).toFixed(1)}`;
    for (let i = 1; i <= 14; i++) {
      const x = (S + 40) * (i / 14) - 20;
      const y = offset + Math.sin(i * freq + rng.next() * 0.02) * amp;
      path += ` L ${x.toFixed(1)} ${y.toFixed(1)}`;
    }
    return `<path d="${path}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round"/>`;
  };
  let out = "";
  for (let i = 0; i < count; i++) {
    const base = i * gap + gap / 2;
    out += build(base, p.print, rng.range(2.4, 4.2));
  }
  for (let i = 0; i < count; i += 2) {
    out += build(i * gap + gap / 2 + shift, p.accent, rng.range(1.6, 2.8));
  }
  return out;
}

/** Órbitas concêntricas irregulares. */
function orbit(rng: Rng, p: PrintPalette): string {
  const cx = rng.range(150, 260);
  const cy = rng.range(160, 240);
  const rings = rng.int(9, 14);
  let out = "";
  for (let i = 1; i <= rings; i++) {
    const rr = (i / rings) * rng.range(150, 175);
    const wobble = rng.range(0.9, 1.14);
    const rot = rng.range(-18, 18);
    const color = i % 3 === 0 ? p.accent : p.print;
    out += `<ellipse cx="${cx}" cy="${cy}" rx="${(rr * wobble).toFixed(1)}" ry="${rr.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${rng.range(1.4, 3.2).toFixed(2)}" transform="rotate(${rot.toFixed(1)} ${cx} ${cy})"/>`;
  }
  out += `<circle cx="${cx}" cy="${cy}" r="${rng.range(10, 22).toFixed(1)}" fill="${p.accent}"/>`;
  return out;
}

/** Xadrez deformado por perspectiva falsa. */
function checkerWarp(rng: Rng, p: PrintPalette): string {
  const n = 11;
  const step = S / n;
  const skew = rng.range(-0.34, 0.34);
  const bend = rng.range(18, 46);
  let out = "";
  for (let row = 0; row < n; row++) {
    for (let col = 0; col < n; col++) {
      if ((row + col) % 2 !== 0) continue;
      const x = col * step;
      const y = row * step;
      const off = Math.sin((col / n) * Math.PI) * bend * skew;
      const skewPt = (y / S) * skew * 40;
      out += `<rect x="${(x + off + skewPt).toFixed(1)}" y="${(y + off * 0.4).toFixed(1)}" width="${(step * 1.02).toFixed(1)}" height="${(step * 0.92).toFixed(1)}" fill="${row % 4 === 0 ? p.accent : p.print}" opacity="${rng.range(0.78, 1).toFixed(2)}"/>`;
    }
  }
  return out;
}

/** Tipografia slab empilhada. */
function slabType(rng: Rng, p: PrintPalette): string {
  const words = ["MAD", "RUÍDO", "SELVA", "MAD", "98", "ZINE"];
  const w = rng.pick(words);
  const rows = rng.int(5, 7);
  const size = S / rows / 0.78;
  let out = "";
  for (let i = 0; i < rows; i++) {
    const fill = i % 3 === 1 ? p.accent : p.print;
    const xoff = rng.range(-14, 14);
    out += `<text x="${(xoff).toFixed(1)}" y="${((i + 1) * (S / rows) * 0.94).toFixed(1)}" font-family="Helvetica, Arial, sans-serif" font-weight="900" font-size="${size.toFixed(1)}" letter-spacing="-0.04em" fill="${fill}" textLength="${S + 20}" lengthAdjust="spacingAndGlyphs">${w}</text>`;
  }
  return out;
}

/** Colagem de recortes retangulares e arcos. */
function collage(rng: Rng, p: PrintPalette): string {
  let out = "";
  const pieces = rng.int(9, 14);
  for (let i = 0; i < pieces; i++) {
    const type = rng.next();
    const fill = rng.chance(0.4) ? p.accent : p.print;
    const rot = rng.range(-28, 28);
    const x = rng.range(10, 300);
    const y = rng.range(10, 300);
    if (type < 0.52) {
      const w = rng.range(50, 190);
      const h = rng.range(40, 150);
      out += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" opacity="${rng.range(0.7, 1).toFixed(2)}" transform="rotate(${rot.toFixed(1)} ${(x + w / 2).toFixed(1)} ${(y + h / 2).toFixed(1)})"/>`;
    } else if (type < 0.8) {
      const r = rng.range(30, 110);
      out += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${fill}" opacity="${rng.range(0.6, 0.95).toFixed(2)}"/>`;
    } else {
      const r = rng.range(50, 130);
      out += `<path d="M ${x.toFixed(1)} ${y.toFixed(1)} a ${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${(r * 2).toFixed(1)} 0" fill="none" stroke="${fill}" stroke-width="${rng.range(6, 20).toFixed(1)}"/>`;
    }
  }
  return out;
}

/** Arco de pincel expressivo. */
function brushArc(rng: Rng, p: PrintPalette): string {
  let out = "";
  const arcs = rng.int(3, 5);
  for (let i = 0; i < arcs; i++) {
    const x1 = rng.range(20, 120);
    const y1 = rng.range(120, 320);
    const x2 = rng.range(280, 390);
    const y2 = rng.range(80, 300);
    const cx = rng.range(140, 280);
    const cy = rng.range(0, 160);
    const color = i % 2 === 0 ? p.print : p.accent;
    out += `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${rng.range(10, 30).toFixed(1)}" stroke-linecap="round" opacity="${rng.range(0.72, 1).toFixed(2)}"/>`;
  }
  const dots = rng.int(6, 14);
  for (let i = 0; i < dots; i++) {
    out += `<circle cx="${rng.range(0, S).toFixed(1)}" cy="${rng.range(0, S).toFixed(1)}" r="${rng.range(1.5, 5).toFixed(1)}" fill="${p.print}" opacity="0.75"/>`;
  }
  return out;
}

/** Grade editorial com falha em fatias horizontais. */
function gridGlitch(rng: Rng, p: PrintPalette): string {
  const rows = rng.int(9, 13);
  const cols = 6;
  const gapY = S / rows;
  const gapX = S / cols;
  let out = "";
  for (let r = 0; r < rows; r++) {
    const sliceShift = rng.chance(0.32) ? rng.range(-46, 46) : 0;
    const sliceAccent = rng.chance(0.24);
    for (let c = 0; c < cols; c++) {
      if (rng.chance(0.22)) continue;
      const w = gapX * rng.range(0.3, 0.92);
      const h = gapY * rng.range(0.42, 0.86);
      out += `<rect x="${(c * gapX + sliceShift + gapX * 0.06).toFixed(1)}" y="${(r * gapY + gapY * 0.12).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${sliceAccent ? p.accent : p.print}" opacity="${rng.range(0.55, 1).toFixed(2)}"/>`;
    }
  }
  out += `<rect x="${rng.range(0, 120).toFixed(1)}" y="${rng.range(120, 220).toFixed(1)}" width="${rng.range(160, 260).toFixed(1)}" height="${rng.range(18, 40).toFixed(1)}" fill="${p.accent}"/>`;
  return out;
}

/** Fragmentos florais/faunísticos geométricos. */
function floralShard(rng: Rng, p: PrintPalette): string {
  let out = "";
  const shards = rng.int(6, 9);
  for (let i = 0; i < shards; i++) {
    const cx = rng.range(60, 340);
    const cy = rng.range(60, 340);
    const petals = rng.int(5, 9);
    const pr = rng.range(24, 62);
    const color = i % 2 === 0 ? p.print : p.accent;
    let petalsMarkup = "";
    for (let k = 0; k < petals; k++) {
      const a = (k / petals) * Math.PI * 2;
      const px = cx + Math.cos(a) * pr;
      const py = cy + Math.sin(a) * pr;
      petalsMarkup += `<ellipse cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" rx="${(pr * 0.5).toFixed(1)}" ry="${(pr * 0.24).toFixed(1)}" fill="${color}" opacity="${rng.range(0.6, 0.95).toFixed(2)}" transform="rotate(${((a * 180) / Math.PI).toFixed(1)} ${px.toFixed(1)} ${py.toFixed(1)})"/>`;
    }
    out += petalsMarkup;
    out += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(pr * 0.28).toFixed(1)}" fill="${p.fabric}" stroke="${color}" stroke-width="2"/>`;
  }
  const lines = rng.int(3, 6);
  for (let i = 0; i < lines; i++) {
    out += `<line x1="${rng.range(0, S).toFixed(1)}" y1="${rng.range(0, S).toFixed(1)}" x2="${rng.range(0, S).toFixed(1)}" y2="${rng.range(0, S).toFixed(1)}" stroke="${p.accent}" stroke-width="${rng.range(1, 2.6).toFixed(1)}"/>`;
  }
  return out;
}

/** Hachura cruzada artesanal. */
function crosshatch(rng: Rng, p: PrintPalette): string {
  let out = "";
  const gapA = rng.range(9, 16);
  const gapB = rng.range(11, 19);
  for (let d = -S; d < S * 2; d += gapA) {
    out += `<line x1="${d}" y1="0" x2="${d + S}" y2="${S}" stroke="${p.print}" stroke-width="${rng.range(0.7, 1.6).toFixed(2)}" opacity="0.8"/>`;
  }
  for (let d = -S; d < S * 2; d += gapB) {
    out += `<line x1="${d}" y1="${S}" x2="${d + S}" y2="0" stroke="${p.accent}" stroke-width="${rng.range(0.6, 1.3).toFixed(2)}" opacity="0.62"/>`;
  }
  const arcs = rng.int(2, 4);
  for (let i = 0; i < arcs; i++) {
    out += `<circle cx="${rng.range(90, 310).toFixed(1)}" cy="${rng.range(90, 310).toFixed(1)}" r="${rng.range(50, 120).toFixed(1)}" fill="none" stroke="${p.print}" stroke-width="${rng.range(3, 8).toFixed(1)}"/>`;
  }
  return out;
}

const GENERATORS: Record<
  PrintStyle,
  (rng: Rng, p: PrintPalette) => string
> = {
  halftone,
  risoLines,
  orbit,
  checkerWarp,
  slabType,
  collage,
  brushArc,
  gridGlitch,
  floralShard,
  crosshatch,
};

/**
 * Gera o miolo SVG da estampa. Determinístico: mesma semente, mesmo desenho —
 * portanto o HTML do servidor e o do cliente coincidem (sem erro de hidratação).
 */
export function buildPrint(
  style: PrintStyle,
  seed: string,
  palette: PrintPalette,
): string {
  const rng = makeRng(seed);
  return GENERATORS[style](rng, palette);
}
