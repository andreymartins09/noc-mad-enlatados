import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";

import SmoothScroll from "@/components/layout/SmoothScroll";
import Cursor from "@/components/layout/Cursor";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/commerce/CartDrawer";
import ScrollReveal from "@/components/ui/ScrollReveal";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-instrument",
  axes: ["wdth"],
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-instrument-serif",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mad-enlatados.noc.local"),
  title: {
    default: "MAD ENLATADOS — Experiência Digital",
    template: "%s · MAD Enlatados",
  },
  description:
    "Experiência digital imersiva inspirada na MAD Enlatados — streetwear independente brasileiro. Conceito de portfólio não oficial desenvolvido pela NOC.",
  keywords: [
    "streetwear",
    "moda independente",
    "MAD Enlatados",
    "NOC",
    "experiência digital",
    "WebGL",
  ],
  authors: [{ name: "NOC Studio" }],
  openGraph: {
    title: "MAD ENLATADOS — Experiência Digital",
    description:
      "Streetwear independente brasileiro em uma experiência WebGL imersiva. Conceito de portfólio não oficial da NOC.",
    type: "website",
    locale: "pt_BR",
  },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f3efe6",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className={`${instrumentSans.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          // Marca que o JS está ativo antes da hidratação, evitando "flash" de
          // conteúdo revelado e liberando animações baseadas em scroll.
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.remove('no-js');document.documentElement.classList.add('js');`,
          }}
        />
      </head>
      <body>
        <a className="skip-link" href="#conteudo">
          Pular para o conteúdo
        </a>
        <SmoothScroll />
        <Cursor />
        <ScrollReveal />
        <Header />
        <main id="conteudo">{children}</main>
        <Footer />
        <CartDrawer />
      </body>
    </html>
  );
}
