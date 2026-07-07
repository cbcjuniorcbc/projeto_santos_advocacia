import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { Analytics } from "@vercel/analytics/next";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://santosadvespecializada.com"),
  title: "Santos Advocacia Especializada | Advogada em Embu das Artes",
  description:
    "Escritório de advocacia especializado em Direito Trabalhista, Cível e Previdenciário. Dra. Vanessa A. Santos — mais de 20 anos de atuação em Embu das Artes e Grande São Paulo.",
  keywords: [
    "advogado Embu das Artes",
    "advocacia trabalhista SP",
    "advogado previdenciário",
    "Santos Advocacia Especializada",
    "Vanessa Santos advogada",
    "escritório de advocacia Embu das Artes",
    "advogado cível São Paulo",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Santos Advocacia Especializada | Advogada em Embu das Artes",
    description:
      "Escritório de advocacia especializado em Direito Trabalhista, Cível e Previdenciário.",
    url: "https://santosadvespecializada.com",
    siteName: "Santos Advocacia Especializada",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/images/logo-circular-fundo-preto.png",
        width: 1200,
        height: 630,
        alt: "Santos Advocacia Especializada",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Santos Advocacia Especializada | Advogada em Embu das Artes",
    description:
      "Escritório de advocacia especializado em Direito Trabalhista, Cível e Previdenciário.",
    images: ["/images/logo-circular-fundo-preto.png"],
  },
  robots: { index: true, follow: true },
};

const schemaOrg = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["LegalService", "LocalBusiness"],
      name: "Santos Advocacia Especializada",
      description:
        "Escritório de advocacia especializado em Direito Trabalhista, Cível e Previdenciário.",
      url: "https://santosadvespecializada.com",
      telephone: "+55-11-4149-3421",
      email: "contato@santosadvespecializada.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Rua Cerqueira César, 841",
        addressLocality: "Embu das Artes",
        addressRegion: "SP",
        postalCode: "06813-000",
        addressCountry: "BR",
      },
      openingHours: "Mo-Fr 09:00-18:00",
      areaServed: ["Embu das Artes", "Grande São Paulo"],
      priceRange: "$$",
      sameAs: [
        "https://www.instagram.com/santosadvespecializada/",
        "https://www.facebook.com/santosadvespecializada/",
      ],
    },
    {
      "@type": "Person",
      name: "Vanessa A. Santos",
      jobTitle: "Advogada",
      worksFor: { "@type": "LegalService", name: "Santos Advocacia Especializada" },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className="dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='light'){document.documentElement.classList.remove('dark')}else{document.documentElement.classList.add('dark')}}catch(e){}})()`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrg) }}
        />
      </head>
      <body
        className={`${inter.variable} ${playfair.variable} font-sans antialiased`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-0 focus:left-0 focus:z-50 focus:px-4 focus:py-2 focus:bg-gold focus:text-zinc-950"
        >
          Pular para o conteúdo
        </a>
        <Navbar />
        <main id="main-content" role="main">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
        <Analytics />
      </body>
    </html>
  );
}
