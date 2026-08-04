import type { Metadata } from "next";
import { Nunito, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { SmoothScrollProvider } from "@/components/smooth-scroll-provider";
import { CartDrawer } from "@/components/cart-drawer";
import { ScrollObserver } from "@/components/scroll-observer";

/* Fonte base — leitura, UI, labels */
const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
  display: "swap",
});

/* Fonte de impacto — títulos colossais, Alta Costura / Luxury */
const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  display: "swap",
});

const SITE_URL = "https://catalago-amigurumis.vercel.app";
const OG_IMAGE = `${SITE_URL}/logo/logo-com-escrita.png`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: "Saeko Artes | Amigurumis e Esculturas em Crochê",
    template: "%s | Saeko Artes",
  },

  description:
    "Esculturas manuais e amigurumis exclusivos feitos em Mairinque. Conheça nossas peças únicas, artesanais e com design kawaii.",

  keywords: [
    "amigurumi",
    "crochê",
    "artesanato",
    "Saeko Artes",
    "Mairinque",
    "encomenda amigurumi",
    "presente criativo",
    "kawaii",
    "amigurumi São Paulo",
    "crochê artesanal",
  ],

  authors: [{ name: "Saeko Artes", url: SITE_URL }],

  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_URL,
    siteName: "Saeko Artes",
    title: "Saeko Artes | Amigurumis e Esculturas em Crochê",
    description:
      "Esculturas manuais e amigurumis exclusivos feitos em Mairinque. Conheça nossas peças únicas, artesanais e com design kawaii.",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Saeko Artes — amigurumis artesanais em crochê feitos à mão",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Saeko Artes | Amigurumis e Esculturas em Crochê",
    description:
      "Amigurumis e esculturas em crochê feitos à mão com carinho e qualidade em Mairinque, SP.",
    images: [OG_IMAGE],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${nunito.variable} ${playfairDisplay.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-background text-foreground">
        <SmoothScrollProvider>
          <ScrollObserver />
          <Header />
          <CartDrawer />
          <main className="flex-1 min-h-screen flex flex-col">{children}</main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
