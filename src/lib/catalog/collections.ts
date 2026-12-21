import type { Collection } from "./types";

/**
 * Coleções de demonstração. Os nomes de estação são genéricos e os textos são
 * ficção editorial — não reproduzem comunicados oficiais da marca.
 */
export const collections: Collection[] = [
  {
    id: "col-selva",
    slug: "selva-cruel",
    title: "SELVA CRUEL",
    subtitle: "Coleção cápsula",
    year: "2026",
    statement:
      "Um recorte sobre fauna, mito e desejo. Estampas que misturam gravura antiga e erro de impressão, como um zine encontrado numa banca de bairro.",
    demo: true,
  },
  {
    id: "col-madson",
    slug: "madson-jr",
    title: "MADSON JR.",
    subtitle: "Série recorrente",
    year: "2025",
    statement:
      "A caricatura como linguagem. Traço grosso, sombra de meio-tom e a ideia de que todo retrato é também uma piada sobre quem olha.",
    demo: true,
  },
  {
    id: "col-rua",
    slug: "rua-e-ruido",
    title: "RUA E RUÍDO",
    subtitle: "Editorial",
    year: "2025",
    statement:
      "Fotografia analógica, tipografia de jornal popular e a cidade como matéria-prima. O barulho da rua virou textura.",
    demo: true,
  },
  {
    id: "col-mag",
    slug: "mad-mag",
    title: "MAD MAG",
    subtitle: "Publicação",
    year: "2026",
    statement:
      "Um caderno de arte dentro da marca. Páginas soltas, colaborações e o exercício de tratar roupa como publicação periódica.",
    demo: true,
  },
  {
    id: "col-samba",
    slug: "samba-cancao",
    title: "SAMBA-CANÇÃO",
    subtitle: "Cápsula musical",
    year: "2026",
    statement:
      "Ritmo como padrão gráfico. Full-prints construídos a partir de repetição, refrão e saturação de cor.",
    demo: true,
  },
  {
    id: "col-maradona",
    slug: "mad-x-maradona",
    title: "MAD X MARADONA",
    subtitle: "Colaboração",
    year: "2025",
    statement:
      "Um exercício de colagem em torno do ídolo popular. Homenagem iconográfica, tratada como cartaz de arquivo.",
    demo: true,
  },
];

export const collectionBySlug = (slug: string): Collection | undefined =>
  collections.find((c) => c.slug === slug);

export const collectionById = (id: string): Collection | undefined =>
  collections.find((c) => c.id === id);
