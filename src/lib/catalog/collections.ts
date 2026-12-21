import type { Collection } from "./types";

export const collections: Collection[] = [
  {
    "id": "04-2026",
    "slug": "04-2026",
    "title": "04 — 2026",
    "subtitle": "Coleção",
    "year": "2026",
    "statement": "BOLSA LONA (MINI) · BOLSA REALTREE (MINI)",
    "demo": false
  },
  {
    "id": "03-2026",
    "slug": "03-2026",
    "title": "03 — 2026",
    "subtitle": "Coleção",
    "year": "2026",
    "statement": "CAMISETA REPTILIANO (PRETO) · CAMISETA FACE (OFF-WHITE)",
    "demo": false
  },
  {
    "id": "02-2026",
    "slug": "02-2026",
    "title": "02 — 2026",
    "subtitle": "Coleção",
    "year": "2026",
    "statement": "CAMISETA ALVEJADA (PRETO) · CAMISETA JESUS CROSS (VERDE)",
    "demo": false
  },
  {
    "id": "1-2026",
    "slug": "1-2026",
    "title": "01 — 2026",
    "subtitle": "Coleção",
    "year": "2026",
    "statement": "CAMISETA PORTAL BORDADA  (OFF WHITE) · CALÇA JEANS CURVAS BARRA XADREZ",
    "demo": false
  },
  {
    "id": "mad-x-maradona",
    "slug": "mad-x-maradona",
    "title": "MAD X MARADONA",
    "subtitle": "MAD Enlatados",
    "year": "",
    "statement": "MOLETOM AUTO-RETRATO (PRETO) · CAMISETA TORCIDA MARACONHA (OFF WHITE)",
    "demo": false
  },
  {
    "id": "04-2025",
    "slug": "04-2025",
    "title": "04 — 2025",
    "subtitle": "Coleção",
    "year": "2025",
    "statement": "BOLSA RETANGULAR PADRONAGEM MAD - ROXO · BOLSA RETANGULAR PADRONAGEM MAD - MAPA DE CALOR",
    "demo": false
  },
  {
    "id": "mad-mag",
    "slug": "mad-mag",
    "title": "MAD MAG",
    "subtitle": "MAD Enlatados",
    "year": "",
    "statement": "REVISTA MAD MAG 002",
    "demo": false
  }
];

export const collectionBySlug = (slug: string): Collection | undefined =>
  collections.find((c) => c.slug === slug);

export const collectionById = (id: string): Collection | undefined =>
  collections.find((c) => c.id === id);
