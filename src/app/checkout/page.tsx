"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart, cartCount, cartSubtotal } from "@/lib/store/cart";
import { formatBRL } from "@/lib/catalog/format";
import { productBySlug } from "@/lib/catalog/queries";
import GarmentArt from "@/components/ui/GarmentArt";

export default function CheckoutPage() {
  const { lines, clear } = useCart();
  const [submitted, setSubmitted] = useState(false);
  const count = cartCount(lines);
  const subtotal = cartSubtotal(lines);

  const [form, setForm] = useState({
    nome: "Visitante NOC",
    email: "visitante@noc.local",
    cep: "01001-000",
    endereco: "Praça da Sé, 1",
    cidade: "São Paulo",
    estado: "SP",
    pagamento: "pix-demo",
  });

  if (submitted) {
    return (
      <div className="section shell">
        <div className="checkout-success">
          <span className="kicker">Simulação concluída</span>
          <h1 className="display" style={{ fontSize: "clamp(2.4rem, 6vw, 4.8rem)", marginTop: "0.5rem" }}>
            Pedido registrado (Demo)
          </h1>
          <p className="lede" style={{ marginTop: "1rem" }}>
            Este é um ambiente de demonstração. Nenhum pagamento real foi processado e nenhum produto será enviado.
          </p>
          <div style={{ marginTop: "2rem" }}>
            <Link
              href="/loja"
              className="btn"
              onClick={() => clear()}
            >
              <span>Voltar para a loja</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="section shell">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Início</Link>
        <span aria-hidden="true">/</span>
        <Link href="/loja">Loja</Link>
        <span aria-hidden="true">/</span>
        <span>Checkout Demo</span>
      </nav>

      <header className="shop-head" style={{ marginBottom: "2.5rem" }}>
        <div>
          <p className="kicker">Demonstração</p>
          <h1 className="display shop-title">Checkout simulado</h1>
        </div>
        <p className="demo-flag">Ambiente seguro fictício</p>
      </header>

      {lines.length === 0 ? (
        <div className="shop-empty">
          <p className="display" style={{ fontSize: "var(--step-3)" }}>
            Seu carrinho está vazio
          </p>
          <Link href="/loja" className="btn btn--ghost" style={{ marginTop: "1rem" }}>
            <span>Explorar peças</span>
          </Link>
        </div>
      ) : (
        <div className="checkout-grid">
          <form
            className="checkout-form"
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
          >
            <div className="checkout-section">
              <h2 className="display" style={{ fontSize: "var(--step-1)" }}>
                1. Dados de entrega (Fictício)
              </h2>
              <div className="checkout-fields">
                <label>
                  <span>Nome completo</span>
                  <input
                    type="text"
                    value={form.nome}
                    onChange={(e) => setForm({ ...form, nome: e.target.value })}
                    required
                  />
                </label>
                <label>
                  <span>E-mail</span>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                  />
                </label>
                <div className="checkout-row2">
                  <label>
                    <span>CEP</span>
                    <input
                      type="text"
                      value={form.cep}
                      onChange={(e) => setForm({ ...form, cep: e.target.value })}
                      required
                    />
                  </label>
                  <label>
                    <span>Estado</span>
                    <input
                      type="text"
                      value={form.estado}
                      onChange={(e) => setForm({ ...form, estado: e.target.value })}
                      required
                    />
                  </label>
                </div>
                <label>
                  <span>Endereço</span>
                  <input
                    type="text"
                    value={form.endereco}
                    onChange={(e) => setForm({ ...form, endereco: e.target.value })}
                    required
                  />
                </label>
              </div>
            </div>

            <div className="checkout-section">
              <h2 className="display" style={{ fontSize: "var(--step-1)" }}>
                2. Pagamento simulado
              </h2>
              <div className="checkout-payOpts">
                <label className={`checkout-payOpt${form.pagamento === "pix-demo" ? " is-on" : ""}`}>
                  <input
                    type="radio"
                    name="pagamento"
                    value="pix-demo"
                    checked={form.pagamento === "pix-demo"}
                    onChange={(e) => setForm({ ...form, pagamento: e.target.value })}
                  />
                  <span>PIX Instantâneo (Simulado)</span>
                </label>
                <label className={`checkout-payOpt${form.pagamento === "cartao-demo" ? " is-on" : ""}`}>
                  <input
                    type="radio"
                    name="pagamento"
                    value="cartao-demo"
                    checked={form.pagamento === "cartao-demo"}
                    onChange={(e) => setForm({ ...form, pagamento: e.target.value })}
                  />
                  <span>Cartão de Crédito (Simulado)</span>
                </label>
              </div>
            </div>

            <button type="submit" className="btn btn--block">
              <span>Finalizar pedido de demonstração</span>
            </button>
          </form>

          {/* Resumo do pedido */}
          <div className="checkout-summary">
            <h2 className="display" style={{ fontSize: "var(--step-1)", marginBottom: "1rem" }}>
              Resumo ({count})
            </h2>
            <ul className="checkout-lines">
              {lines.map((l) => {
                const product = productBySlug(l.slug);
                return (
                  <li className="checkout-line" key={l.key}>
                    <div className="checkout-line__art">
                      {product && (
                        <GarmentArt
                          kind={product.kind}
                          print={product.print}
                          seed={product.slug}
                          palette={product.colorway}
                          id={`chk-${product.id}`}
                        />
                      )}
                    </div>
                    <div className="checkout-line__info">
                      <p className="label">{l.name}</p>
                      <p className="kicker">Tam. {l.size} · Qtd. {l.qty}</p>
                    </div>
                    <p className="tabular">{formatBRL(l.price * l.qty)}</p>
                  </li>
                );
              })}
            </ul>

            <div className="checkout-totals">
              <div className="checkout-totalRow">
                <span>Subtotal</span>
                <span className="tabular">{formatBRL(subtotal)}</span>
              </div>
              <div className="checkout-totalRow">
                <span>Frete (Demo)</span>
                <span className="tabular">Grátis</span>
              </div>
              <div className="checkout-totalRow checkout-totalRow--bold">
                <span>Total</span>
                <span className="tabular">{formatBRL(subtotal)}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
