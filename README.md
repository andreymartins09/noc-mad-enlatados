# MAD ENLATADOS — Experiência Digital Imersiva

Conceito de portfólio digital independente desenvolvido por **NOC Studio**.  
Inspiração estética: **MAD Enlatados** (streetwear independente brasileiro).  
Inspiração interativa: **Lusion** (WebGL experimental e animação espacial).

---

## Stack Tecnológica

- **Next.js 16** com App Router e React 19
- **TypeScript** e **Tailwind CSS v4**
- **Three.js** (shaders GLSL personalizados sem dependências de R3F para o Hero)
- **Zustand** (estado persistente do carrinho de compras)
- **Lenis** (rolagem suave)

---

## Execução Local

```powershell
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

---

## Estrutura do Projeto

- `src/app/` — Rotas e páginas (Home, Loja, PDP, Coleções, Lookbook, Universo, Checkout)
- `src/components/` — Layout, WebGL, UI, componentes de comércio
- `src/lib/` — Catálogo, gerador procedural de estampas e silhuetas, estado do carrinho
- `src/styles/` — Tokens, CSS editorial e animações
