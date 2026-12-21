/**
 * Estrutura central do catálogo.
 *
 * IMPORTANTE — Todos os registros marcados com `demo: true` são conteúdo
 * fictício de demonstração. Nomes, preços e disponibilidade NÃO representam
 * produtos, preços ou estoque verificados da MAD Enlatados. Ver ASSET_MANIFEST.md.
 */

export type CategorySlug =
  | "camisetas"
  | "baby-tee"
  | "camisas"
  | "moletons"
  | "calcas"
  | "bermudas"
  | "jerseys"
  | "bolsas"
  | "acessorios";

export type GarmentKind =
  | "tee"
  | "babytee"
  | "shirt"
  | "hoodie"
  | "pants"
  | "shorts"
  | "jersey"
  | "bag"
  | "cap"
  | "sock";

export type PrintStyle =
  | "halftone"
  | "risoLines"
  | "orbit"
  | "checkerWarp"
  | "slabType"
  | "collage"
  | "brushArc"
  | "gridGlitch"
  | "floralShard"
  | "crosshatch";

export interface ProductColorway {
  photo?: string;
  /** Nome em português, ex.: "Off-white", "Preto" */
  name: string;
  /** Cor do tecido */
  fabric: string;
  /** Cor da estampa principal */
  print: string;
  /** Cor de apoio da estampa */
  accent: string;
}

export interface Product {
  /** Identificador estável e legível (usado no seed da arte procedural) */
  id: string;
  /** Slug da rota /produto/[slug] */
  slug: string;
  name: string;
  category: CategorySlug;
  collectionIds: string[];
  kind: GarmentKind;
  print: PrintStyle;
  /** Preço em centavos — formatação via Intl.BRL */
  price: number;
  /** Preço anterior em centavos (opcional) */
  compareAt?: number;
  description: string;
  /** Ficha técnica curta, usada na página de produto */
  specs: string[];
  sizes: string[];
  colorway: ProductColorway;
  /** Variante secundária de cor para a "frente"/"costas" da peça */
  colorwayBack?: ProductColorway;
  available: boolean;
  featured?: boolean;
  /** Identifica peças de demonstração */
  demo: boolean;
  /** Posição editorial na grade da loja (1–4) para ritmo visual */
  editorialSpan?: 1 | 2 | 3 | 4;
}

export interface Collection {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  year: string;
  statement: string;
  demo: boolean;
}
