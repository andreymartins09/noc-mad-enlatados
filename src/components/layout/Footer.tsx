import Link from "next/link";
import { footerNav } from "@/lib/nav";

const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__band" aria-hidden="true">
        <div className="marquee" style={{ ["--marquee-duration" as string]: "42s" }}>
          {[0, 1].map((k) => (
            <div className="marquee__track" key={k}>
              {Array.from({ length: 6 }).map((_, i) => (
                <span className="marquee__item display" key={i}>
                  MAD ENLATADOS
                  <span className="marquee__sep">✳</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="site-footer__main shell">
        <div className="site-footer__cols">
          <div className="site-footer__brand">
            <p className="display site-footer__word">
              MAD
              <br />
              ENLATADOS
            </p>
            <p className="site-footer__tag">
              Streetwear independente brasileiro. Conceito digital não oficial
              desenvolvido pela NOC.
            </p>
          </div>

          <nav className="site-footer__group" aria-label="Comprar">
            <p className="kicker">Comprar</p>
            <ul>
              {footerNav.comprar.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="ulink">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="site-footer__group" aria-label="Sobre">
            <p className="kicker">Projeto</p>
            <ul>
              {footerNav.sobre.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="ulink">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-footer__group">
            <p className="kicker">Contato</p>
            <ul>
              <li>
                <a href="mailto:estudio@noc.local" className="ulink">
                  estudio@noc.local
                </a>
              </li>
              <li>
                <span className="site-footer__muted">Atendimento fictício</span>
              </li>
            </ul>
            <p className="demo-flag" style={{ marginTop: "1.2rem" }}>
              Demonstração
            </p>
          </div>
        </div>

        <div className="site-footer__disclaimer">
          <p>
            <strong>Aviso.</strong> Este é um projeto de portfólio independente e não
            oficial da NOC. Não foi encomendado, aprovado ou endossado pela MAD
            Enlatados. Nomes de produtos, preços e disponibilidade são conteúdo
            fictício de demonstração e não representam ofertas reais. Nenhum
            pagamento é processado e nenhum dado pessoal é coletado. Todas as
            imagens são arte vetorial original gerada para este conceito.
          </p>
          <p className="site-footer__legal">
            © {year} NOC Studio · Feito no Brasil
          </p>
        </div>
      </div>
    </footer>
  );
}
