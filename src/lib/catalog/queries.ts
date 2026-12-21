import { products } from "./products";
import type { CategorySlug, Product } from "./types";

export type SortKey = "destaque" | "preco-asc" | "preco-desc" | "nome";

export const SORT_LABELS: Record<SortKey, string> = {
  destaque: "Destaque",
  "preco-asc": "Menor preço",
  "preco-desc": "Maior preço",
  nome: "A–Z",
};

export interface FilterOptions {
  query?: string;
  categories?: CategorySlug[];
  collections?: string[];
  sort?: SortKey;
  onlyAvailable?: boolean;
}

const norm = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

export function filterProducts(opts: FilterOptions = {}): Product[] {
  const { query, categories, collections, sort = "destaque", onlyAvailable } = opts;
  const q = query ? norm(query.trim()) : "";

  let list = products.filter((p) => {
    if (onlyAvailable && !p.available) return false;
    if (categories?.length && !categories.includes(p.category)) return false;
    if (collections?.length && !p.collectionIds.some((c) => collections.includes(c)))
      return false;
    if (q) {
      const haystack = norm(`${p.name} ${p.category} ${p.description}`);
      if (!haystack.includes(q)) return false;
    }
    return true;
  });

  list = [...list];
  switch (sort) {
    case "preco-asc":
      list.sort((a, b) => a.price - b.price);
      break;
    case "preco-desc":
      list.sort((a, b) => b.price - a.price);
      break;
    case "nome":
      list.sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
      break;
    default:
      list.sort((a, b) => Number(b.featured ?? 0) - Number(a.featured ?? 0));
  }
  return list;
}

export const allProducts = (): Product[] => products;

export const productBySlug = (slug: string): Product | undefined =>
  products.find((p) => p.slug === slug);

export const featuredProducts = (limit = 6): Product[] =>
  products.filter((p) => p.featured).slice(0, limit);

export const productsByCategory = (category: CategorySlug): Product[] =>
  products.filter((p) => p.category === category);

export const productsByCollection = (collectionId: string): Product[] =>
  products.filter((p) => p.collectionIds.includes(collectionId));

export function relatedProducts(product: Product, limit = 4): Product[] {
  const scored = products
    .filter((p) => p.slug !== product.slug)
    .map((p) => {
      let score = 0;
      if (p.collectionIds.some((c) => product.collectionIds.includes(c))) score += 3;
      if (p.category === product.category) score += 2;
      if (p.print === product.print) score += 1;
      return { p, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((x) => x.p);
}

/** Contagem por categoria, para os filtros da loja. */
export function categoryCounts(): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const p of products) counts[p.category] = (counts[p.category] ?? 0) + 1;
  return counts;
}

/** Contagem por coleção. */
export function collectionCounts(): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const p of products)
    for (const c of p.collectionIds) counts[c] = (counts[c] ?? 0) + 1;
  return counts;
}
