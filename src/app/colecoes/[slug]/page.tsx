import { notFound } from "next/navigation";
import { collectionBySlug, collections } from "@/lib/catalog/collections";
import { productsByCollection } from "@/lib/catalog/queries";
import ProductCard from "@/components/commerce/ProductCard";
import Link from "next/link";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const col = collectionBySlug(slug);
  if (!col) return { title: "Coleção não encontrada" };
  return {
    title: `${col.title} — Coleções`,
    description: col.statement,
  };
}

export default async function CollectionDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const col = collectionBySlug(slug);
  if (!col) notFound();

  const items = productsByCollection(col.id);

  return (
    <div className="section shell">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Início</Link>
        <span aria-hidden="true">/</span>
        <Link href="/colecoes">Coleções</Link>
        <span aria-hidden="true">/</span>
        <span>{col.title}</span>
      </nav>

      <header className="shop-head" style={{ marginBottom: "3rem" }}>
        <div>
          <p className="kicker">{col.subtitle} · {col.year}</p>
          <h1 className="display shop-title">{col.title}</h1>
        </div>
        <p className="shop-count tabular">
          {items.length} {items.length === 1 ? "peça" : "peças"}
        </p>
      </header>

      <div className="col-detailStatement">
        <p className="display--serif" style={{ fontSize: "var(--step-2)" }}>
          &ldquo;{col.statement}&rdquo;
        </p>
      </div>

      <div className="shop-grid" style={{ marginTop: "3rem" }}>
        {items.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
