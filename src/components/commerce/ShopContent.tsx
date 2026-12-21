"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useMemo, useState, useTransition } from "react";
import { categories } from "@/lib/catalog/categories";
import { collections } from "@/lib/catalog/collections";
import { filterProducts, SORT_LABELS, type SortKey } from "@/lib/catalog/queries";
import type { CategorySlug } from "@/lib/catalog/types";
import ProductCard from "@/components/commerce/ProductCard";

export default function LojaContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const query = searchParams.get("busca") ?? "";
  const catParam = searchParams.get("categoria");
  const colParam = searchParams.get("colecao");
  const sortParam = (searchParams.get("ordenar") as SortKey) ?? "destaque";
  const onlyAvail = searchParams.get("disponivel") === "true";

  const activeCategories = useMemo<CategorySlug[]>(() => {
    if (!catParam) return [];
    return catParam.split(",").filter(Boolean) as CategorySlug[];
  }, [catParam]);

  const activeCollections = useMemo<string[]>(() => {
    if (!colParam) return [];
    return colParam.split(",").filter(Boolean);
  }, [colParam]);

  const [inputVal, setInputVal] = useState(query);

  const filtered = useMemo(
    () =>
      filterProducts({
        query,
        categories: activeCategories,
        collections: activeCollections,
        sort: sortParam,
        onlyAvailable: onlyAvail,
      }),
    [query, activeCategories, activeCollections, sortParam, onlyAvail],
  );

  const updateParams = (updater: (p: URLSearchParams) => void) => {
    const p = new URLSearchParams(searchParams.toString());
    updater(p);
    startTransition(() => {
      router.push(`/loja?${p.toString()}`, { scroll: false });
    });
  };

  const toggleCategory = (slug: CategorySlug) => {
    updateParams((p) => {
      const set = new Set(activeCategories);
      if (set.has(slug)) set.delete(slug);
      else set.add(slug);
      if (set.size > 0) p.set("categoria", Array.from(set).join(","));
      else p.delete("categoria");
    });
  };

  const toggleCollection = (slug: string) => {
    updateParams((p) => {
      const set = new Set(activeCollections);
      if (set.has(slug)) set.delete(slug);
      else set.add(slug);
      if (set.size > 0) p.set("colecao", Array.from(set).join(","));
      else p.delete("colecao");
    });
  };

  const clearAll = () => {
    setInputVal("");
    startTransition(() => {
      router.push("/loja", { scroll: false });
    });
  };

  return (
    <div className="shop-page shell">
      <header className="shop-head">
        <div>
          <p className="kicker">Catálogo</p>
          <h1 className="display shop-title">Loja / Arquivo</h1>
        </div>
        <p className="shop-count tabular">
          {filtered.length} {filtered.length === 1 ? "peça" : "peças"}
        </p>
      </header>

      {/* Barra de busca e ordenação */}
      <div className="shop-bar" id="busca">
        <form
          className="shop-search"
          onSubmit={(e) => {
            e.preventDefault();
            updateParams((p) => {
              if (inputVal.trim()) p.set("busca", inputVal.trim());
              else p.delete("busca");
            });
          }}
        >
          <input
            type="search"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Buscar peça, material, estampa..."
            aria-label="Buscar produtos"
          />
          <button type="submit" className="btn btn--ghost">
            <span>Buscar</span>
          </button>
        </form>

        <div className="shop-sort">
          <label htmlFor="sort-select" className="kicker">
            Ordenar:
          </label>
          <select
            id="sort-select"
            value={sortParam}
            onChange={(e) =>
              updateParams((p) => p.set("ordenar", e.target.value))
            }
          >
            {Object.entries(SORT_LABELS).map(([k, label]) => (
              <option key={k} value={k}>
                {label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="shop-layout">
        {/* Filtros laterais */}
        <aside className="shop-filters" aria-label="Filtros">
          <div className="shop-filterGroup">
            <div className="shop-filterHead">
              <p className="kicker">Categorias</p>
              {activeCategories.length > 0 && (
                <button
                  type="button"
                  className="shop-filterClear"
                  onClick={() => updateParams((p) => p.delete("categoria"))}
                >
                  Limpar
                </button>
              )}
            </div>
            <ul className="shop-filterList">
              {categories.map((c) => {
                const active = activeCategories.includes(c.slug);
                return (
                  <li key={c.slug}>
                    <button
                      type="button"
                      className={`shop-filterBtn${active ? " is-on" : ""}`}
                      onClick={() => toggleCategory(c.slug)}
                    >
                      <span>{c.label}</span>
                      <span className="shop-filterCheck" aria-hidden="true">
                        {active ? "■" : "□"}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="shop-filterGroup">
            <div className="shop-filterHead">
              <p className="kicker">Coleções</p>
              {activeCollections.length > 0 && (
                <button
                  type="button"
                  className="shop-filterClear"
                  onClick={() => updateParams((p) => p.delete("colecao"))}
                >
                  Limpar
                </button>
              )}
            </div>
            <ul className="shop-filterList">
              {collections.map((col) => {
                const active = activeCollections.includes(col.id);
                return (
                  <li key={col.id}>
                    <button
                      type="button"
                      className={`shop-filterBtn${active ? " is-on" : ""}`}
                      onClick={() => toggleCollection(col.id)}
                    >
                      <span>{col.title}</span>
                      <span className="shop-filterCheck" aria-hidden="true">
                        {active ? "■" : "□"}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="shop-filterGroup">
            <label className="shop-checkbox">
              <input
                type="checkbox"
                checked={onlyAvail}
                onChange={(e) =>
                  updateParams((p) => {
                    if (e.target.checked) p.set("disponivel", "true");
                    else p.delete("disponivel");
                  })
                }
              />
              <span>Apenas disponíveis</span>
            </label>
          </div>

          {(activeCategories.length > 0 ||
            activeCollections.length > 0 ||
            query ||
            onlyAvail) && (
            <button type="button" className="btn btn--block" onClick={clearAll}>
              <span>Limpar todos os filtros</span>
            </button>
          )}
        </aside>

        {/* Grade de produtos */}
        <div className={`shop-gridWrap${isPending ? " is-pending" : ""}`}>
          {filtered.length === 0 ? (
            <div className="shop-empty">
              <p className="display" style={{ fontSize: "var(--step-3)" }}>
                Nenhuma peça encontrada
              </p>
              <p className="shop-emptyText">
                Tente ajustar os filtros ou remover a busca atual.
              </p>
              <button type="button" className="btn btn--ghost" onClick={clearAll}>
                <span>Ver todas as peças</span>
              </button>
            </div>
          ) : (
            <div className="shop-grid">
              {filtered.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  variant={product.editorialSpan === 2 ? "wide" : "grid"}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
