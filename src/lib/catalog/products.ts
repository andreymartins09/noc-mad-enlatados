import type {
  CategorySlug,
  GarmentKind,
  PrintStyle,
  Product,
  ProductColorway,
} from "./types";

/* ============================================================================
   CATÁLOGO DE DEMONSTRAÇÃO
   ----------------------------------------------------------------------------
   Todo o conteúdo abaixo é FICCIONAL. Nomes, preços e disponibilidade existem
   apenas para viabilizar a demonstração técnica e comercial do conceito.
   Nenhum registro representa produto, preço ou estoque verificado da MAD
   Enlatados. Ver ASSET_MANIFEST.md para o mapeamento de substituição.
   ========================================================================== */

export const SIZE_APPAREL = ["PP", "P", "M", "G", "GG", "XG"];
export const SIZE_ONESIZE = ["Único"];

const COLORWAYS: Record<string, ProductColorway> = {
  offwhite: { name: "Off-white", fabric: "#eee9dd", print: "#1b1a18", accent: "#d4462f" },
  preto: { name: "Preto", fabric: "#232120", print: "#f2eee2", accent: "#ff4d00" },
  cru: { name: "Cru", fabric: "#ddd2b8", print: "#241f19", accent: "#1212ff" },
  cinza: { name: "Cinza mescla", fabric: "#b8b6ae", print: "#171614", accent: "#1212ff" },
  vermelho: { name: "Vermelho", fabric: "#b8302a", print: "#f7f0e0", accent: "#ffe45c" },
  verde: { name: "Verde musgo", fabric: "#4a5a3a", print: "#f4eeda", accent: "#ff9fb0" },
  azul: { name: "Azul royal", fabric: "#243a86", print: "#f5f1e3", accent: "#ffe45c" },
  laranja: { name: "Laranja", fabric: "#d8581c", print: "#211c17", accent: "#1212ff" },
  rosa: { name: "Rosa", fabric: "#e3a3ac", print: "#241b1d", accent: "#1212ff" },
  jeans: { name: "Jeans", fabric: "#4a6482", print: "#f4eede", accent: "#ff4d00" },
  caqui: { name: "Caqui", fabric: "#a99b7b", print: "#221e18", accent: "#b8302a" },
  amarelo: { name: "Amarelo", fabric: "#e8c53f", print: "#1d1a14", accent: "#1212ff" },
  marinho: { name: "Azul-marinho", fabric: "#1d2440", print: "#f0ead9", accent: "#ff9fb0" },
  grafite: { name: "Grafite", fabric: "#3a3a3c", print: "#efeade", accent: "#ffe45c" },
  roxo: { name: "Roxo", fabric: "#4c3a72", print: "#f2ecdf", accent: "#ffe45c" },
};

interface Draft {
  slug: string;
  name: string;
  category: CategorySlug;
  kind: GarmentKind;
  collectionIds: string[];
  print: PrintStyle;
  price: number;
  compareAt?: number;
  color: keyof typeof COLORWAYS;
  back?: keyof typeof COLORWAYS;
  description: string;
  specs: string[];
  sizes?: string[];
  available?: boolean;
  featured?: boolean;
  editorialSpan?: 1 | 2 | 3 | 4;
}

const drafts: Draft[] = [
  /* ————— CAMISETAS ————— */
  {
    slug: "camiseta-selva-cruel",
    name: "Camiseta Selva Cruel",
    category: "camisetas",
    kind: "tee",
    collectionIds: ["col-selva"],
    print: "floralShard",
    price: 15900,
    compareAt: 19900,
    color: "offwhite",
    description:
      "Malha pesada de algodão penteado com estampa frontal em gravura de fauna. O desenho nasce de um recorte de herbário antigo atravessado por falhas de impressão propositais.",
    specs: ["100% algodão penteado 30.1", "Malha pesada 210 g/m²", "Estampa em silk dupla passagem", "Modelagem ampla"],
    featured: true,
    editorialSpan: 2,
  },
  {
    slug: "camiseta-madson-jr-raio-x",
    name: "Camiseta Madson Jr. Raio-X",
    category: "camisetas",
    kind: "tee",
    collectionIds: ["col-madson"],
    print: "halftone",
    price: 16900,
    color: "preto",
    back: "offwhite",
    description:
      "Retrato em meio-tom com sobreposição de raios gráficos. Impressão que simula erro de registro de serigrafia em três cores.",
    specs: ["100% algodão penteado 30.1", "Malha pesada 210 g/m²", "Estampa costas full", "Modelagem ampla"],
    featured: true,
    editorialSpan: 1,
  },
  {
    slug: "camiseta-rua-e-ruido",
    name: "Camiseta Rua e Ruído",
    category: "camisetas",
    kind: "tee",
    collectionIds: ["col-rua"],
    print: "collage",
    price: 14900,
    color: "cinza",
    description:
      "Colagem tipográfica inspirada em jornais populares. Fragmentos de manchete viram textura, e a costas recebe um bloco de texto invertido.",
    specs: ["100% algodão penteado", "Malha leve 185 g/m²", "Estampa em pigmento", "Gola reforçada"],
    editorialSpan: 1,
  },
  {
    slug: "camiseta-samba-cancao-azul",
    name: "Camiseta Samba-Canção",
    category: "camisetas",
    kind: "tee",
    collectionIds: ["col-samba"],
    print: "risoLines",
    price: 17900,
    color: "azul",
    back: "offwhite",
    description:
      "Padrão de linhas onduladas que remete a partitura e a ondas de rádio. Impressão contínua, cortada pela costura lateral.",
    specs: ["100% algodão", "Malha pesada 210 g/m²", "Full-print", "Modelagem reta"],
    featured: true,
    editorialSpan: 2,
  },
  {
    slug: "camiseta-orbita-baixa",
    name: "Camiseta Órbita Baixa",
    category: "camisetas",
    kind: "tee",
    collectionIds: ["col-selva"],
    print: "orbit",
    price: 15500,
    color: "verde",
    description:
      "Órbitas concêntricas desenhadas à mão e vetorizadas em escala industrial. A estampa ocupa o centro do peito e transborda para a manga.",
    specs: ["100% algodão penteado", "Malha 200 g/m²", "Silk 4 cores", "Barra dupla"],
    editorialSpan: 1,
  },
  {
    slug: "camiseta-xadrez-torto",
    name: "Camiseta Xadrez Torto",
    category: "camisetas",
    kind: "tee",
    collectionIds: ["col-rua"],
    print: "checkerWarp",
    price: 16500,
    compareAt: 18900,
    color: "vermelho",
    description:
      "Xadrez deformado por perspectiva falsa, como um piso visto de um ângulo impossível. Estampa em duas cores com reserva de tecido.",
    specs: ["100% algodão", "Malha pesada", "Estampa com reserva", "Modelagem ampla"],
    available: false,
    editorialSpan: 1,
  },
  {
    slug: "camiseta-bloco-de-tipo",
    name: "Camiseta Bloco de Tipo",
    category: "camisetas",
    kind: "tee",
    collectionIds: ["col-mag"],
    print: "slabType",
    price: 14500,
    color: "offwhite",
    description:
      "Tipografia slab empilhada até o limite do quadro. Um exercício sobre quando a palavra deixa de ser leitura e vira imagem.",
    specs: ["100% algodão penteado", "Malha 185 g/m²", "Silk 1 cor", "Gola canelada"],
    editorialSpan: 1,
  },
  {
    slug: "camiseta-grade-quebrada",
    name: "Camiseta Grade Quebrada",
    category: "camisetas",
    kind: "tee",
    collectionIds: ["col-mag"],
    print: "gridGlitch",
    price: 15900,
    color: "preto",
    description:
      "Grade editorial que falha em fatias horizontais. Referência direta a erro de escaneamento de revista.",
    specs: ["100% algodão", "Malha 200 g/m²", "Estampa digital", "Modelagem reta"],
    editorialSpan: 1,
  },
  {
    slug: "camiseta-traco-grosso",
    name: "Camiseta Traço Grosso",
    category: "camisetas",
    kind: "tee",
    collectionIds: ["col-madson"],
    print: "brushArc",
    price: 15500,
    color: "laranja",
    description:
      "Pincelada única, digitalizada e ampliada até perder a nitidez. A cor do tecido atravessa as bordas do traço.",
    specs: ["100% algodão", "Malha pesada", "Silk 2 cores", "Modelagem ampla"],
    editorialSpan: 1,
  },
  {
    slug: "camiseta-costura-aparente",
    name: "Camiseta Costura Aparente",
    category: "camisetas",
    kind: "tee",
    collectionIds: ["col-rua"],
    print: "crosshatch",
    price: 18900,
    color: "cru",
    description:
      "Trama de hachuras cruzadas impressa em baixa opacidade sobre tecido cru. Peça de acabamento mais artesanal.",
    specs: ["Algodão cru", "Malha 190 g/m²", "Estampa em duas passagens", "Costura aparente"],
    editorialSpan: 1,
  },

  /* ————— BABY TEES ————— */
  {
    slug: "baby-tee-alvejada",
    name: "Baby Tee Alvejada",
    category: "baby-tee",
    kind: "babytee",
    collectionIds: ["col-selva"],
    print: "halftone",
    price: 12900,
    color: "offwhite",
    description:
      "Modelagem curta e justa, com estampa pequena e centralizada. Meio-tom aplicado em escala mínima, quase um selo.",
    specs: ["Algodão com elastano", "Malha canelada", "Estampa 12 × 12 cm", "Modelagem baby"],
    featured: true,
    sizes: SIZE_APPAREL,
    editorialSpan: 1,
  },
  {
    slug: "baby-tee-corazon-partido",
    name: "Baby Tee Corazón Partido",
    category: "baby-tee",
    kind: "babytee",
    collectionIds: ["col-madson"],
    print: "collage",
    price: 13500,
    color: "rosa",
    description:
      "Coração partido em recorte de revista, com contorno desalinhado em segunda cor. Nostalgia sem verniz.",
    specs: ["Algodão com elastano", "Malha canelada", "Estampa frontal", "Decote canelado"],
    sizes: SIZE_APPAREL,
    editorialSpan: 1,
  },
  {
    slug: "baby-tee-sonho-lauryn",
    name: "Baby Tee Sonho Lauryn",
    category: "baby-tee",
    kind: "babytee",
    collectionIds: ["col-samba"],
    print: "brushArc",
    price: 13900,
    color: "preto",
    description:
      "Arco de pincel atravessando o peito, com tipografia manual sobreposta. Peça curta de festa e rua.",
    specs: ["Algodão com elastano", "Malha canelada", "Estampa silk", "Modelagem baby"],
    sizes: SIZE_APPAREL,
    editorialSpan: 1,
  },

  /* ————— CAMISAS ————— */
  {
    slug: "camisa-frankenstein",
    name: "Camisa Frankenstein",
    category: "camisas",
    kind: "shirt",
    collectionIds: ["col-mag"],
    print: "collage",
    price: 31900,
    compareAt: 37900,
    color: "preto",
    description:
      "Camisa de alfaiataria leve com colagem costurada à mão em retalhos de tecido. Cada peça tem composição ligeiramente diferente.",
    specs: ["Viscose com linho", "Botões de madeira", "Colagem em retalho", "Modelagem solta"],
    featured: true,
    sizes: SIZE_APPAREL,
    editorialSpan: 2,
  },
  {
    slug: "camisa-mulholland",
    name: "Camisa Mulholland",
    category: "camisas",
    kind: "shirt",
    collectionIds: ["col-rua"],
    print: "gridGlitch",
    price: 29900,
    color: "offwhite",
    description:
      "Camisa de manga curta com grade impressa em baixo contraste. Peça pensada para ser usada aberta, sobreposta.",
    specs: ["Algodão leve", "Bolso frontal", "Estampa localizada", "Modelagem reta"],
    sizes: SIZE_APPAREL,
    editorialSpan: 1,
  },
  {
    slug: "camisa-linho-cru",
    name: "Camisa Linho Cru",
    category: "camisas",
    kind: "shirt",
    collectionIds: ["col-rua"],
    print: "crosshatch",
    price: 33900,
    color: "cru",
    description:
      "Alfaiataria em linho com hachura sutil bordada. Peça de transição entre editorial e uso diário.",
    specs: ["Linho 100%", "Bordado tom sobre tom", "Gola italiana", "Modelagem ampla"],
    sizes: SIZE_APPAREL,
    editorialSpan: 1,
  },

  /* ————— MOLETONS ————— */
  {
    slug: "moletom-madson-cinza",
    name: "Moletom Madson Cinza",
    category: "moletons",
    kind: "hoodie",
    collectionIds: ["col-madson"],
    print: "halftone",
    price: 39900,
    compareAt: 44900,
    color: "cinza",
    description:
      "Moletom com capuz e retrato em meio-tom grande nas costas. Felpa pesada, pensada para o inverno da cidade.",
    specs: ["Moletom felpado 400 g/m²", "Capuz forrado", "Estampa costas", "Bolsos canguru"],
    featured: true,
    sizes: SIZE_APPAREL,
    editorialSpan: 2,
  },
  {
    slug: "moletom-98-laranja",
    name: "Moletom 98 Laranja",
    category: "moletons",
    kind: "hoodie",
    collectionIds: ["col-samba"],
    print: "slabType",
    price: 37900,
    color: "laranja",
    description:
      "Bloco tipográfico laranja sobre laranja, visível apenas pela textura do relevo. Comentário sobre a cor como assinatura.",
    specs: ["Moletom felpado", "Estampa em relevo", "Punhos canelados", "Modelagem ampla"],
    sizes: SIZE_APPAREL,
    editorialSpan: 1,
  },
  {
    slug: "moletom-zip-jesus-cross",
    name: "Moletom Zip Jesus Cross",
    category: "moletons",
    kind: "hoodie",
    collectionIds: ["col-selva"],
    print: "risoLines",
    price: 42900,
    color: "preto",
    back: "vermelho",
    description:
      "Zíper completo com linhas riso em duas cores cruzando o corpo. Fecho metálico e gola alta.",
    specs: ["Moletom felpado", "Zíper metálico", "Estampa dupla face", "Gola alta"],
    sizes: SIZE_APPAREL,
    editorialSpan: 1,
  },
  {
    slug: "moletom-auto-retrato",
    name: "Moletom Auto-Retrato",
    category: "moletons",
    kind: "hoodie",
    collectionIds: ["col-mag"],
    print: "brushArc",
    price: 38900,
    color: "grafite",
    description:
      "Pincelada autobiográfica impressa como assinatura. Peça silenciosa, quase um documento.",
    specs: ["Moletom felpado", "Estampa pequena", "Capuz simples", "Modelagem reta"],
    sizes: SIZE_APPAREL,
    editorialSpan: 1,
  },

  /* ————— CALÇAS ————— */
  {
    slug: "calca-balao-caqui",
    name: "Calça Balão Caqui",
    category: "calcas",
    kind: "pants",
    collectionIds: ["col-rua"],
    print: "crosshatch",
    price: 34900,
    color: "caqui",
    description:
      "Corte balão com pregas e barra ajustável. Volume construído na modelagem, sem estampa.",
    specs: ["Sarja de algodão", "Pregas frontais", "Barra com cordão", "Modelagem balão"],
    featured: true,
    sizes: SIZE_APPAREL,
    editorialSpan: 2,
  },
  {
    slug: "calca-jeans-curva-rosa",
    name: "Calça Jeans Curva Rosa",
    category: "calcas",
    kind: "pants",
    collectionIds: ["col-selva"],
    print: "orbit",
    price: 36900,
    color: "rosa",
    description:
      "Jeans de corte curvo com lavagem rosa e órbita bordada no quadril. Peça de presença forte.",
    specs: ["Denim 12 oz", "Lavagem tingida", "Bordado no quadril", "Modelagem curva"],
    sizes: SIZE_APPAREL,
    editorialSpan: 1,
  },
  {
    slug: "calca-alfaiataria-risca",
    name: "Calça Alfaiataria Risca",
    category: "calcas",
    kind: "pants",
    collectionIds: ["col-mag"],
    print: "risoLines",
    price: 39900,
    color: "preto",
    description:
      "Alfaiataria com risca de giz desenhada à mão, levemente irregular a cada perna.",
    specs: ["Poliéster com lã", "Risca pintada", "Corte reto", "Forro parcial"],
    available: false,
    sizes: SIZE_APPAREL,
    editorialSpan: 1,
  },
  {
    slug: "calca-cargo-seis-bolsos",
    name: "Calça Cargo Seis Bolsos",
    category: "calcas",
    kind: "pants",
    collectionIds: ["col-rua"],
    print: "gridGlitch",
    price: 32900,
    color: "verde",
    description:
      "Cargo utilitária com seis bolsos e grade impressa em tom sobre tom. Estrutura sobre estrutura.",
    specs: ["Sarja pesada", "Seis bolsos", "Estampa tom sobre tom", "Modelagem ampla"],
    sizes: SIZE_APPAREL,
    editorialSpan: 1,
  },

  /* ————— BERMUDAS ————— */
  {
    slug: "bermuda-balao-relevos",
    name: "Bermuda Balão Relevos",
    category: "bermudas",
    kind: "shorts",
    collectionIds: ["col-rua"],
    print: "checkerWarp",
    price: 24900,
    color: "preto",
    description:
      "Bermuda balão com relevos em xadrez deformado aplicados por prensa térmica.",
    specs: ["Sarja de algodão", "Relevo térmico", "Cós elástico", "Modelagem balão"],
    featured: true,
    sizes: SIZE_APPAREL,
    editorialSpan: 2,
  },
  {
    slug: "bermuda-nba-sublima",
    name: "Bermuda NBA Sublima",
    category: "bermudas",
    kind: "shorts",
    collectionIds: ["col-samba"],
    print: "slabType",
    price: 22900,
    color: "azul",
    back: "amarelo",
    description:
      "Bermuda esportiva com bloqueio tipográfico em duas cores. Sublimação total.",
    specs: ["Poliéster técnico", "Sublimação total", "Cós com cordão", "Modelagem solta"],
    sizes: SIZE_APPAREL,
    editorialSpan: 1,
  },
  {
    slug: "bermuda-tres-quartos",
    name: "Bermuda Três Quartos",
    category: "bermudas",
    kind: "shorts",
    collectionIds: ["col-madson"],
    print: "halftone",
    price: 23900,
    color: "preto",
    description:
      "Corte três quartos com um único retrato em meio-tom na perna esquerda. Assimetria intencional.",
    specs: ["Sarja leve", "Estampa unilateral", "Bolsos laterais", "Modelagem reta"],
    sizes: SIZE_APPAREL,
    editorialSpan: 1,
  },

  /* ————— JERSEYS ————— */
  {
    slug: "jersey-maradona-10",
    name: "Jersey Maradona 10",
    category: "jerseys",
    kind: "jersey",
    collectionIds: ["col-maradona"],
    print: "collage",
    price: 29900,
    color: "azul",
    back: "offwhite",
    description:
      "Jersey de malha leve com número aplicado em colagem. Homenagem iconográfica tratada como cartaz de arquivo.",
    specs: ["Malha esportiva", "Número aplicado", "Gola polo", "Modelagem ampla"],
    featured: true,
    sizes: SIZE_APPAREL,
    editorialSpan: 2,
  },
  {
    slug: "jersey-maradona-ouro",
    name: "Jersey Maradona Ouro",
    category: "jerseys",
    kind: "jersey",
    collectionIds: ["col-maradona"],
    print: "brushArc",
    price: 31900,
    color: "amarelo",
    description:
      "Versão dourada da jersey de colaboração, com arco de pincel no peito e tipografia costurada.",
    specs: ["Malha esportiva", "Tipografia costurada", "Gola polo", "Modelagem ampla"],
    sizes: SIZE_APPAREL,
    editorialSpan: 1,
  },
  {
    slug: "jersey-longsleeve-death-circle",
    name: "Longsleeve Death Circle",
    category: "jerseys",
    kind: "jersey",
    collectionIds: ["col-madson"],
    print: "orbit",
    price: 27900,
    compareAt: 32900,
    color: "preto",
    description:
      "Manga longa com círculo de órbitas no peito e listras nos punhos. Peça de pista de dança.",
    specs: ["Malha canelada", "Estampa frontal", "Punhos listrados", "Modelagem justa"],
    sizes: SIZE_APPAREL,
    editorialSpan: 1,
  },

  /* ————— BOLSAS ————— */
  {
    slug: "bolsa-lona-grande",
    name: "Bolsa Lona Grande",
    category: "bolsas",
    kind: "bag",
    collectionIds: ["col-rua"],
    print: "slabType",
    price: 29900,
    color: "cru",
    description:
      "Bolsa de lona com tipografia serigrafada em duas passagens. Alças reforçadas e bolso interno.",
    specs: ["Lona de algodão 16 oz", "Serigrafia 2 cores", "Alça reforçada", "47 × 38 cm"],
    sizes: SIZE_ONESIZE,
    featured: true,
    editorialSpan: 1,
  },
  {
    slug: "bolsa-lona-mini",
    name: "Bolsa Lona Mini",
    category: "bolsas",
    kind: "bag",
    collectionIds: ["col-rua"],
    print: "slabType",
    price: 19900,
    color: "cru",
    description:
      "Versão compacta da bolsa de lona, com a mesma tipografia reduzida a um selo.",
    specs: ["Lona de algodão 16 oz", "Serigrafia 2 cores", "Alça curta", "28 × 22 cm"],
    sizes: SIZE_ONESIZE,
    editorialSpan: 1,
  },
  {
    slug: "bolsa-retangular-padronagem",
    name: "Bolsa Retangular Padronagem",
    category: "bolsas",
    kind: "bag",
    collectionIds: ["col-selva"],
    print: "floralShard",
    price: 26900,
    color: "roxo",
    description:
      "Bolsa retangular com padronagem de fauna fragmentada. Fecho de zíper e forro contrastante.",
    specs: ["Tecido sintético", "Padronagem total", "Forro contrastante", "32 × 20 cm"],
    available: false,
    sizes: SIZE_ONESIZE,
    editorialSpan: 1,
  },
  {
    slug: "bolsa-realtree-grande",
    name: "Bolsa Realtree Grande",
    category: "bolsas",
    kind: "bag",
    collectionIds: ["col-selva"],
    print: "crosshatch",
    price: 43900,
    compareAt: 49900,
    color: "verde",
    description:
      "Bolsa grande com hachura de camouflage desenhada à mão. Capacidade para o dia inteiro.",
    specs: ["Lona técnica", "Hachura manual", "Bolso interno com zíper", "52 × 40 cm"],
    sizes: SIZE_ONESIZE,
    editorialSpan: 4,
  },
  {
    slug: "bolsa-realtree-mini",
    name: "Bolsa Realtree Mini",
    category: "bolsas",
    kind: "bag",
    collectionIds: ["col-selva"],
    print: "crosshatch",
    price: 39900,
    color: "verde",
    description:
      "Mini bolsa transversal com a mesma hachura de camouflage, em escala reduzida.",
    specs: ["Lona técnica", "Alça transversal", "Hachura manual", "24 × 18 cm"],
    sizes: SIZE_ONESIZE,
    editorialSpan: 1,
  },

  /* ————— ACESSÓRIOS ————— */
  {
    slug: "bone-baseball-cap",
    name: "Boné Baseball Cap",
    category: "acessorios",
    kind: "cap",
    collectionIds: ["col-rua"],
    print: "slabType",
    price: 13900,
    color: "azul",
    description:
      "Boné de seis gomos com bordado frontal e aba curva. Peça de uso diário.",
    specs: ["Sarja de algodão", "Bordado frontal", "Fecho traseiro", "Aba curva"],
    sizes: SIZE_ONESIZE,
    featured: true,
    editorialSpan: 1,
  },
  {
    slug: "bone-aba-reta-tweed",
    name: "Boné Aba Reta Tweed",
    category: "acessorios",
    kind: "cap",
    collectionIds: ["col-mag"],
    print: "gridGlitch",
    price: 14900,
    color: "cinza",
    description:
      "Aba reta em tweed com grade bordada em fio contrastante. Acabamento de alfaiataria.",
    specs: ["Tweed", "Bordado em grade", "Aba reta", "Ajuste snapback"],
    sizes: SIZE_ONESIZE,
    editorialSpan: 1,
  },
  {
    slug: "bandeira-mao",
    name: "Bandeira de Mão",
    category: "acessorios",
    kind: "cap",
    collectionIds: ["col-mag"],
    print: "collage",
    price: 8900,
    color: "vermelho",
    description:
      "Bandeira de mão em tecido leve, com colagem impressa. Item de arquibancada e de exposição.",
    specs: ["Poliéster leve", "Impressão total", "90 × 60 cm", "Bainha reforçada"],
    sizes: SIZE_ONESIZE,
    editorialSpan: 1,
  },
  {
    slug: "meia-canelada-fauna",
    name: "Meia Canelada Fauna",
    category: "acessorios",
    kind: "sock",
    collectionIds: ["col-selva"],
    print: "halftone",
    price: 5900,
    color: "offwhite",
    description:
      "Meia canelada com meio-tom de fauna no cano. Par único, vendido em conjunto duplo.",
    specs: ["Algodão com poliamida", "Cano alto", "Meio-tom impresso", "Par duplo"],
    sizes: SIZE_ONESIZE,
    editorialSpan: 1,
  },
  {
    slug: "revista-mad-mag-002",
    name: "Revista MAD MAG 002",
    category: "acessorios",
    kind: "cap",
    collectionIds: ["col-mag"],
    print: "collage",
    price: 6900,
    color: "offwhite",
    description:
      "Publicação de 96 páginas com colaborações, ensaios visuais e caderno de estampas. Objeto editorial da marca.",
    specs: ["96 páginas", "Papel offset 120 g", "Capa cartão", "21 × 28 cm"],
    sizes: SIZE_ONESIZE,
    featured: true,
    editorialSpan: 1,
  },
];

/** Constrói o catálogo completo a partir dos rascunhos. */
export const products: Product[] = drafts.map((d, index) => {
  const colorway = COLORWAYS[d.color];
  const back = d.back ? COLORWAYS[d.back] : undefined;
  return {
    id: `${String(index + 1).padStart(3, "0")}-${d.slug}`,
    slug: d.slug,
    name: d.name,
    category: d.category,
    collectionIds: d.collectionIds,
    kind: d.kind,
    print: d.print,
    price: d.price,
    compareAt: d.compareAt,
    description: d.description,
    specs: d.specs,
    sizes: d.sizes ?? SIZE_APPAREL,
    colorway,
    colorwayBack: back ?? {
      ...colorway,
      fabric: colorway.print,
      print: colorway.fabric,
    },
    available: d.available ?? true,
    featured: d.featured ?? false,
    demo: true,
    editorialSpan: d.editorialSpan ?? 1,
  };
});
