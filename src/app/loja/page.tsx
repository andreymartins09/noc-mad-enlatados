import { Suspense } from "react";
import ShopContent from "@/components/commerce/ShopContent";

export const metadata = {
  title: "Loja / Catálogo",
  description: "Explore o catálogo de peças, coleções e acessórios da MAD Enlatados.",
};

export default function ShopPage() {
  return (
    <div className="section">
      <Suspense fallback={<div className="shell"><p className="kicker">Carregando loja...</p></div>}>
        <ShopContent />
      </Suspense>
    </div>
  );
}
