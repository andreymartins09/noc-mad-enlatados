import Link from "next/link";
import Hero from "@/components/home/Hero";
import ProductCard from "@/components/commerce/ProductCard";
import { productsByCategory } from "@/lib/catalog/queries";

export default function HomePage() {
  const categories = ["camisetas", "calcas", "bolsas"] as const;
  const picks = categories.flatMap((category) =>
    productsByCategory(category).filter((product) => product.available).slice(0, 1)
  );

  return (
    <>
      <Hero />
      <section className="section shell" aria-labelledby="home-picks">
        <header className="shop-head" style={{ flexWrap: "wrap" }}>
          <div>
            <p className="kicker">Seleção MAD</p>
            <h2 id="home-picks" className="display col-title">Em destaque</h2>
          </div>
          <Link href="/loja" className="btn btn--ghost">
            <span>Ver toda a loja ↗</span>
          </Link>
        </header>
        <div className="col-block__grid" style={{ marginTop: "2rem" }}>
          {picks.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </>
  );
}
