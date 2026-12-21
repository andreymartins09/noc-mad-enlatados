import Link from "next/link";
import { collections } from "@/lib/catalog/collections";
import { productsByCollection } from "@/lib/catalog/queries";
import ProductCard from "@/components/commerce/ProductCard";

export const metadata = {
  title: "Coleções / Cápsulas",
  description: "Explore as coleções, séries e cápsulas da MAD Enlatados.",
};

export default function ColecoesPage() {
  return (
    <div className="section shell">
      <header className="shop-head">
        <div>
          <p className="kicker">Arquivo</p>
          <h1 className="display shop-title">Coleções / Séries</h1>
        </div>
        <p className="shop-count tabular">
          {collections.length} {collections.length === 1 ? "cápsula" : "cápsulas"}
        </p>
      </header>

      <div className="collections-list">
        {collections.map((col) => {
          const items = productsByCollection(col.id);
          return (
            <article className="col-block" key={col.id}>
              <div className="col-block__head">
                <div>
                  <span className="kicker">{col.subtitle} · {col.year}</span>
                  <h2 className="display col-title">
                    <Link href={`/colecoes/${col.slug}`}>{col.title}</Link>
                  </h2>
                </div>
                <p className="col-statement lede">{col.statement}</p>
                <Link href={`/colecoes/${col.slug}`} className="btn btn--ghost">
                  <span>Ver cápsula ↗</span>
                </Link>
              </div>

              {items.length > 0 && (
                <div className="col-block__grid">
                  {items.slice(0, 3).map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
