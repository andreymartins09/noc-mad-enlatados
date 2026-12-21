# ASSET_MANIFEST.md

Este documento cataloga os ativos visuais e estruturais do projeto e indica os caminhos de substituição para fotografias reais da marca, caso necessário.

## 1. Arte Vetorial Procedural (Atuais)
Para garantir funcionamento imediato sem exigir scraping ou downloads manuais, o projeto utiliza um sistema autoral de **arte vetorial procedural** (`src/lib/art/garment.ts` e `print.ts`). Cada peça é renderizada deterministicamente em SVG a partir da semente do produto.

## 2. Caminho de Substituição para Fotografias Reais
Caso seja desejada a integração de fotografias reais de estúdio ou lookbook da MAD Enlatados:
- **Localização:** `public/images/products/`
- **Formato recomendado:** WebP / AVIF (proporção 4:5 vertical).
- **Integração:** Substituir o componente `GarmentArt` em `ProductCard.tsx` e `ProductDetail.tsx` por tags `<Image>` do Next.js apontando para os caminhos correspondentes no diretório público.
