export interface NavLink {
  href: string;
  label: string;
  /** Rótulo curto para espaços reduzidos */
  short?: string;
  note?: string;
}

export const primaryNav: NavLink[] = [
  { href: "/loja", label: "Loja", note: "Catálogo completo" },
  { href: "/colecoes", label: "Coleções", note: "Cápsulas e séries" },
  { href: "/lookbook", label: "Lookbook", note: "Editorial interativo" },
  { href: "/universo", label: "Universo", note: "Cultura e colaborações" },
];

export const shopByCategory: NavLink[] = [
  { href: "/loja?categoria=camisetas", label: "Camisetas" },
  { href: "/loja?categoria=baby-tee", label: "Baby Tees" },
  { href: "/loja?categoria=camisas", label: "Camisas" },
  { href: "/loja?categoria=moletons", label: "Moletons" },
  { href: "/loja?categoria=calcas", label: "Calças" },
  { href: "/loja?categoria=bermudas", label: "Bermudas" },
  { href: "/loja?categoria=jerseys", label: "Jerseys" },
  { href: "/loja?categoria=bolsas", label: "Bolsas" },
  { href: "/loja?categoria=acessorios", label: "Acessórios" },
];

export const footerNav = {
  comprar: [
    { href: "/loja", label: "Todos os produtos" },
    { href: "/loja?ordenar=preco-asc", label: "Menor preço" },
    { href: "/colecoes", label: "Coleções" },
    { href: "/lookbook", label: "Lookbook" },
  ],
  sobre: [
    { href: "/universo", label: "Universo MAD" },
    { href: "/universo#colaboracoes", label: "Colaborações" },
    { href: "/universo#publicacao", label: "MAD MAG" },
    { href: "/sobre", label: "Sobre este projeto" },
  ],
} as const;
