import type { CategorySlug } from "./types";

export interface CategoryDef {
  slug: CategorySlug;
  label: string;
  /** Rótulo curto para filtros compactos */
  short: string;
}

export const categories: CategoryDef[] = [
  { slug: "camisetas", label: "Camisetas", short: "Camisetas" },
  { slug: "baby-tee", label: "Baby Tees", short: "Baby Tee" },
  { slug: "camisas", label: "Camisas", short: "Camisas" },
  { slug: "moletons", label: "Parte de cima", short: "Parte de cima" },
  { slug: "calcas", label: "Calças", short: "Calças" },
  { slug: "bermudas", label: "Bermudas", short: "Bermudas" },
  { slug: "jerseys", label: "Jerseys", short: "Jerseys" },
  { slug: "bolsas", label: "Bolsas", short: "Bolsas" },
  { slug: "acessorios", label: "Acessórios", short: "Acessórios" },
];

export const categoryLabel = (slug: CategorySlug): string =>
  categories.find((c) => c.slug === slug)?.label ?? slug;

export const categoryBySlug = (slug: string): CategoryDef | undefined =>
  categories.find((c) => c.slug === slug);
