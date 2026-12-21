import Link from "next/link";

export const metadata = {
  title: "Universo / Cultura",
  description: "Colaborações, projetos artísticos, publicação MAD MAG e referências.",
};

export default function UniversoPage() {
  return (
    <div className="section shell">
      <header className="shop-head">
        <div>
          <p className="kicker">Cultura</p>
          <h1 className="display shop-title">Universo MAD</h1>
        </div>
        <p className="shop-count tabular">Arquivo 01</p>
      </header>

      <div className="univ-grid">
        <article className="univ-card univ-card--hero">
          <div className="univ-card__meta">
            <span className="kicker">Publicação · Trimestral</span>
            <h2 className="display" style={{ fontSize: "clamp(2rem, 4vw, 3.6rem)", marginTop: "0.5rem" }}>
              MAD MAG
            </h2>
            <p className="lede" style={{ marginTop: "1rem" }}>
              Um caderno de arte dentro da marca. Páginas soltas, entrevistas e o exercício de tratar roupa como publicação periódica.
            </p>
            <div style={{ marginTop: "1.5rem" }}>
              <Link href="/produto/revista-mad-mag-002" className="btn btn--blue">
                <span>Comprar edição 002</span>
              </Link>
            </div>
          </div>
          <div className="univ-card__art">
            <div className="frame frame--ratio-tall" style={{ background: "#1b1a18" }}>
              <div className="univ-magCover">
                <span className="display" style={{ color: "#fff", fontSize: "4rem" }}>MAG</span>
                <span className="kicker" style={{ color: "#ffe45c" }}>N. 002 — 2026</span>
              </div>
            </div>
          </div>
        </article>

        <article className="univ-card">
          <div className="univ-card__meta">
            <span className="kicker">Colaboração · Cápsula</span>
            <h2 className="display" style={{ fontSize: "2.2rem", marginTop: "0.4rem" }}>
              MAD X MARADONA
            </h2>
            <p className="prose" style={{ marginTop: "0.75rem" }}>
              Homenagem iconográfica tratada como cartaz de arquivo. O ídolo popular transformado em estampa de alta densidade.
            </p>
            <div style={{ marginTop: "1.2rem" }}>
              <Link href="/loja?colecao=col-maradona" className="ulink">
                Ver peças da collab ↗
              </Link>
            </div>
          </div>
        </article>

        <article className="univ-card">
          <div className="univ-card__meta">
            <span className="kicker">Manifesto</span>
            <h2 className="display" style={{ fontSize: "2.2rem", marginTop: "0.4rem" }}>
              Rua e Ruído
            </h2>
            <p className="prose" style={{ marginTop: "0.75rem" }}>
              Fotografia analógica e tipografia de jornal popular. A cidade como matéria-prima de cada silhueta.
            </p>
            <div style={{ marginTop: "1.2rem" }}>
              <Link href="/colecoes/rua-e-ruido" className="ulink">
                Ler manifesto ↗
              </Link>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
