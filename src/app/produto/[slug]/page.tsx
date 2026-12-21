import { notFound } from "next/navigation";
import { productBySlug, relatedProducts, allProducts } from "@/lib/catalog/queries";
import ProductDetail from "@/components/commerce/ProductDetail";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return allProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const product = productBySlug(slug);
  if (!product) return { title: "Peça não encontrada" };
  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = productBySlug(slug);
  if (!product) notFound();

  const related = relatedProducts(product, 4);

  return <ProductDetail product={product} related={related} />;
}
