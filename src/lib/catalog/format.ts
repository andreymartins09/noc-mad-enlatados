const brl = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  minimumFractionDigits: 2,
});

/** Formata centavos em Real brasileiro. Ex.: 18900 -> "R$ 189,00" */
export function formatBRL(cents: number): string {
  return brl.format(cents / 100);
}

/** Formata sem o símbolo, para uso tipográfico separado. */
export function formatBRLCore(cents: number): string {
  return brl
    .format(cents / 100)
    .replace(/\u00a0/g, " ")
    .replace("R$", "")
    .trim();
}

/** Desconto percentual arredondado. */
export function discountPercent(price: number, compareAt: number): number {
  if (!compareAt || compareAt <= price) return 0;
  return Math.round((1 - price / compareAt) * 100);
}

/** Pluralização simples em português. */
export function plural(n: number, one: string, many: string): string {
  return `${n} ${n === 1 ? one : many}`;
}
