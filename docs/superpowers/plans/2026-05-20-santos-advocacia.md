# Santos Advocacia Especializada — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the complete Santos Advocacia Especializada landing page — Dark Luxe design, Next.js App Router, full SEO, Web3Forms contact, ready for Vercel deployment.

**Architecture:** Single-route landing page (`app/page.tsx`) composed of discrete section components. All office data centralized in `lib/constants.ts`. Dark mode default via Tailwind `class` strategy with localStorage persistence. Web3Forms called client-side — no API route needed. All images in `public/images/`.

**Tech Stack:** Next.js 14+ (App Router) · TypeScript · TailwindCSS (`darkMode: "class"`) · Web3Forms · Playfair Display + Inter (next/font/google) · clsx

---

## File Map

| File | Responsibility |
|---|---|
| `app/layout.tsx` | Root layout, metadata, schema.org JSON-LD, fonts, dark mode init script |
| `app/page.tsx` | Composes all sections |
| `app/globals.css` | Tailwind directives, CSS custom properties, base resets |
| `app/sitemap.ts` | Sitemap generator (Next.js native) |
| `app/robots.ts` | Robots.txt generator (Next.js native) |
| `lib/constants.ts` | All office data, lawyer bio, practice areas, differentials |
| `lib/utils.ts` | `cn()` className helper |
| `hooks/useTheme.ts` | Dark/light mode toggle with localStorage |
| `components/ui/Button.tsx` | Reusable button (primary / secondary variants) |
| `components/ui/SectionTitle.tsx` | Section heading with gold underline accent |
| `components/ui/ContactForm.tsx` | Web3Forms contact form (client component) |
| `components/layout/Navbar.tsx` | Fixed nav, scroll blur, mobile drawer, theme toggle |
| `components/layout/Footer.tsx` | Logo, links, social icons, copyright |
| `components/layout/WhatsAppButton.tsx` | Floating WhatsApp CTA (bottom-right) |
| `components/sections/Hero.tsx` | Hero with slogan, photo, CTAs, grain texture |
| `components/sections/About.tsx` | Lawyer bio, office photo, credential badges |
| `components/sections/PracticeAreas.tsx` | 3-column grid of practice area cards |
| `components/sections/Differentials.tsx` | 4 differential highlight blocks |
| `components/sections/Contact.tsx` | Form + contact data + Google Maps embed |
| `tailwind.config.ts` | Dark mode, gold color, Playfair + Inter font vars |
| `next.config.ts` | Image formats config |
| `.env.local` | WEB3FORMS_KEY + GA_ID (not committed) |
| `.env.example` | Committed env template |

---

### Task 1: Scaffold Next.js project

**Files:** `package.json`, `next.config.ts`, `tailwind.config.ts`, `tsconfig.json` (via create-next-app)

- [ ] **Step 1: Run create-next-app in the project directory**

```powershell
cd C:\Users\cbcju\Desktop\projeto_advocacia
npx create-next-app@latest . --typescript --tailwind --eslint --app --no-src-dir --import-alias "@/*"
```

When prompted "Turbopack for next dev?" → No. Accept all other defaults.

Expected: project files created, `node_modules` installed.

- [ ] **Step 2: Install clsx**

```powershell
npm install clsx
```

- [ ] **Step 3: Verify dev server starts**

```powershell
npm run dev
```

Expected: `Ready - started server on 0.0.0.0:3000`. Open http://localhost:3000 — default Next.js page visible. Stop with Ctrl+C.

- [ ] **Step 4: Commit scaffold**

```bash
git init
git add package.json package-lock.json next.config.ts tsconfig.json .eslintrc.json .gitignore
git commit -m "chore: scaffold Next.js 14 with TypeScript and TailwindCSS"
```

---

### Task 2: Tailwind config + globals.css + next.config.ts

**Files:**
- Modify: `tailwind.config.ts`
- Modify: `app/globals.css`
- Modify: `next.config.ts`

- [ ] **Step 1: Replace `tailwind.config.ts`**

```typescript
import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./hooks/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: "#C9A84C",
          hover: "#E2C069",
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
```

- [ ] **Step 2: Replace `app/globals.css`**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --gold: #C9A84C;
  --gold-hover: #E2C069;
}

html {
  scroll-behavior: smooth;
}

/* Light mode base */
body {
  @apply bg-stone-50 text-zinc-900;
}

/* Dark mode base */
.dark body {
  @apply bg-zinc-950 text-zinc-50;
}

/* Gold text utility */
.text-gold { color: var(--gold); }
.border-gold { border-color: var(--gold); }
.bg-gold { background-color: var(--gold); }

/* Grain texture overlay */
.grain {
  position: relative;
}
.grain::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E");
  opacity: 0.04;
  pointer-events: none;
  z-index: 0;
}
```

- [ ] **Step 3: Replace `next.config.ts`**

```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
```

- [ ] **Step 4: Verify TypeScript compiles**

```powershell
npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 5: Commit**

```bash
git add tailwind.config.ts app/globals.css next.config.ts
git commit -m "chore: configure Tailwind dark mode, gold palette, and CSS custom properties"
```

---

### Task 3: lib/constants.ts

**Files:**
- Create: `lib/constants.ts`

- [ ] **Step 1: Create `lib/constants.ts`**

```typescript
export const OFFICE = {
  name: "Santos Advocacia Especializada",
  slogan: "Direito não é favor.",
  website: "https://santosadvespecializada.com",
  address: {
    street: "Rua Cerqueira César, 841",
    neighborhood: "Jardim Santa Tereza",
    city: "Embu das Artes",
    state: "SP",
    zip: "06813-000",
    full: "Rua Cerqueira César, 841 - Jardim Santa Tereza, Embu das Artes - SP, 06813-000",
  },
  phone: "(11) 4149-3421",
  phoneTel: "+551141493421",
  whatsapp: "(11) 97382-0441",
  whatsappLink: "https://wa.me/5511973820441",
  email: "contato@santosadvespecializada.com",
  hours: "Segunda a Sexta, 09h às 18h",
  instagram: "https://www.instagram.com/santosadvespecializada/",
  facebook: "https://www.facebook.com/santosadvespecializada/",
  mapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3655.1!2d-46.8513!3d-23.6512!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sRua+Cerqueira+C%C3%A9sar%2C+841%2C+Embu+das+Artes!5e0!3m2!1spt-BR!2sbr!4v1",
} as const;

export const LAWYER = {
  name: "Dra. Vanessa A. Santos",
  title: "Advogada",
  bio: [
    "Advogada há mais de 20 anos, formada em 2004, com uma carreira pautada pela excelência e comprometimento com o Direito.",
    "Entre 2016 e 2020, atuou como Coordenadora da Escola Superior da Advocacia (ESA) da Subseção de Embu das Artes, onde desenvolveu e compartilhou conhecimento jurídico de alta qualidade.",
    "Possui especializações em Reforma Trabalhista, Reforma Previdenciária e Reforma do Código de Processo Civil, além de pós-graduação em Direito Previdenciário pela Faculdade Legale e em Direito Penal e Processo Penal pela Escola Paulista de Direito. Concluiu MBA em Gestão Empresarial pela Universidade Anhembi Morumbi.",
    "Atuou como Professora Assistente para o Exame de Ordem na Rede de Ensino LFG e como Professora Titular em preparação para concursos públicos na instituição Tales de Mileto. Exerceu a função de Diretora Jurídica no Conselho de Segurança CONSEG de Embu/Pirajussara.",
    "Como colunista jurídica nos jornais Correio Embuense e Tribuna 116 de Embu/SP, dedica-se a traduzir temas jurídicos complexos em informações acessíveis para a comunidade.",
  ],
  badges: [
    "Formada em 2004",
    "Coordenadora ESA Embu das Artes (2016–2020)",
    "Docente em Direito",
    "Colunista Jurídica",
    "MBA em Gestão Empresarial",
  ],
} as const;

export const PRACTICE_AREAS = [
  {
    id: "trabalhista",
    title: "Direito Trabalhista",
    description:
      "Defesa dos direitos dos trabalhadores e empregadores em rescisões, horas extras, assédio, FGTS e ações perante a Justiça do Trabalho.",
    details: [
      "Rescisões contratuais",
      "Horas extras e intervalos",
      "Assédio moral e sexual",
      "FGTS e verbas rescisórias",
      "Ações na Justiça do Trabalho",
    ],
  },
  {
    id: "civel",
    title: "Direito Cível",
    description:
      "Atuação em contratos, cobranças, responsabilidade civil, indenizações e defesa dos direitos do consumidor.",
    details: [
      "Contratos e obrigações",
      "Cobranças e execuções",
      "Responsabilidade civil",
      "Indenizações por danos",
      "Direito do consumidor",
    ],
  },
  {
    id: "previdenciario",
    title: "Direito Previdenciário",
    description:
      "Orientação e representação em aposentadorias, benefícios do INSS, revisões de benefícios e BPC/LOAS.",
    details: [
      "Aposentadoria por tempo de contribuição",
      "Aposentadoria por invalidez",
      "Auxílio-doença e acidente",
      "BPC/LOAS",
      "Revisões de benefícios",
    ],
  },
] as const;

export const DIFFERENTIALS = [
  {
    title: "20+ Anos de Experiência",
    description: "Carreira iniciada em 2004, com trajetória sólida e comprovada no Direito.",
    icon: "calendar",
  },
  {
    title: "Atendimento Personalizado",
    description: "Escritório boutique focado na atenção individualizada a cada cliente.",
    icon: "person",
  },
  {
    title: "Especialização Comprovada",
    description: "Pós-graduações, MBA e formações específicas nas áreas de atuação.",
    icon: "diploma",
  },
  {
    title: "Presença Regional",
    description: "Sólida atuação em Embu das Artes e toda a Grande São Paulo.",
    icon: "map",
  },
] as const;
```

- [ ] **Step 2: Commit**

```bash
git add lib/constants.ts
git commit -m "feat: add office constants, lawyer bio, practice areas, and differentials"
```

---

### Task 4: lib/utils.ts + hooks/useTheme.ts

**Files:**
- Create: `lib/utils.ts`
- Create: `hooks/useTheme.ts`

- [ ] **Step 1: Create `lib/utils.ts`**

```typescript
import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}
```

- [ ] **Step 2: Create `hooks/useTheme.ts`**

```typescript
"use client";

import { useState, useEffect } from "react";

export function useTheme() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    setIsDark(stored !== "light");
  }, []);

  const toggle = () => {
    const next = !isDark;
    setIsDark(next);
    localStorage.setItem("theme", next ? "dark" : "light");
    document.documentElement.classList.toggle("dark", next);
  };

  return { isDark, toggle };
}
```

- [ ] **Step 3: Commit**

```bash
git add lib/utils.ts hooks/useTheme.ts
git commit -m "feat: add cn utility and useTheme hook"
```

---

### Task 5: app/layout.tsx

**Files:**
- Modify: `app/layout.tsx`

- [ ] **Step 1: Replace `app/layout.tsx`**

```typescript
import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";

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
      </body>
    </html>
  );
}
```

Note: This will show TypeScript errors until Navbar, Footer, and WhatsAppButton are created in later tasks. That is expected.

- [ ] **Step 2: Commit**

```bash
git add app/layout.tsx
git commit -m "feat: add root layout with metadata, schema.org JSON-LD, and font configuration"
```

---

### Task 6: app/sitemap.ts + app/robots.ts

**Files:**
- Create: `app/sitemap.ts`
- Create: `app/robots.ts`

- [ ] **Step 1: Create `app/sitemap.ts`**

```typescript
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://santosadvespecializada.com",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
```

- [ ] **Step 2: Create `app/robots.ts`**

```typescript
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://santosadvespecializada.com/sitemap.xml",
  };
}
```

- [ ] **Step 3: Commit**

```bash
git add app/sitemap.ts app/robots.ts
git commit -m "feat: add sitemap and robots.txt via Next.js native generators"
```

---

### Task 7: UI primitives — Button + SectionTitle

**Files:**
- Create: `components/ui/Button.tsx`
- Create: `components/ui/SectionTitle.tsx`

- [ ] **Step 1: Create `components/ui/Button.tsx`**

```typescript
import { cn } from "@/lib/utils";

interface ButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: "primary" | "secondary";
  href: string;
}

export function Button({ variant = "primary", href, className, children, ...props }: ButtonProps) {
  const isExternal = href.startsWith("http") || href.startsWith("https");

  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className={cn(
        "inline-flex items-center justify-center px-6 py-3 text-sm font-medium rounded transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold",
        variant === "primary" &&
          "bg-gold text-zinc-950 hover:bg-gold-hover",
        variant === "secondary" &&
          "border border-gold text-gold hover:bg-gold hover:text-zinc-950",
        className
      )}
      {...props}
    >
      {children}
    </a>
  );
}
```

- [ ] **Step 2: Create `components/ui/SectionTitle.tsx`**

```typescript
import { cn } from "@/lib/utils";

interface SectionTitleProps {
  tag?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export function SectionTitle({ tag, title, subtitle, centered = false, className }: SectionTitleProps) {
  return (
    <div className={cn("mb-12", centered && "text-center", className)}>
      {tag && (
        <p className="text-gold text-xs font-medium tracking-widest uppercase mb-3">
          {tag}
        </p>
      )}
      <h2 className="font-serif text-3xl md:text-4xl text-zinc-50 dark:text-zinc-50 light:text-zinc-900 mb-4">
        {title}
      </h2>
      <div className={cn("h-px w-16 bg-gold", centered && "mx-auto")} />
      {subtitle && (
        <p className="mt-4 text-zinc-400 dark:text-zinc-400 text-base leading-relaxed max-w-xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add components/ui/Button.tsx components/ui/SectionTitle.tsx
git commit -m "feat: add Button and SectionTitle UI primitives"
```

---

### Task 8: Navbar

**Files:**
- Create: `components/layout/Navbar.tsx`

- [ ] **Step 1: Create `components/layout/Navbar.tsx`**

```typescript
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useTheme } from "@/hooks/useTheme";
import { cn } from "@/lib/utils";
import { OFFICE } from "@/lib/constants";

const NAV_LINKS = [
  { label: "Sobre", href: "#sobre" },
  { label: "Áreas de Atuação", href: "#areas" },
  { label: "Contato", href: "#contato" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { isDark, toggle } = useTheme();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-zinc-950/90 dark:bg-zinc-950/90 backdrop-blur-md border-b border-zinc-800"
          : "bg-transparent"
      )}
    >
      <nav
        className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between"
        role="navigation"
        aria-label="Navegação principal"
      >
        <a href="/" aria-label="Santos Advocacia Especializada — página inicial">
          <Image
            src="/images/logo-fundo-preto.png"
            alt="Santos Advocacia Especializada"
            width={160}
            height={40}
            className="h-10 w-auto dark:block hidden"
            priority
          />
          <Image
            src="/images/logo-dourado.png"
            alt="Santos Advocacia Especializada"
            width={160}
            height={40}
            className="h-10 w-auto dark:hidden block"
            priority
          />
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-zinc-300 dark:text-zinc-300 hover:text-gold transition-colors duration-150"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop actions */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={toggle}
            aria-label={isDark ? "Ativar modo claro" : "Ativar modo escuro"}
            className="p-2 rounded-full text-zinc-400 hover:text-gold transition-colors"
          >
            {isDark ? <SunIcon /> : <MoonIcon />}
          </button>
          <a
            href={OFFICE.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 text-sm border border-gold text-gold hover:bg-gold hover:text-zinc-950 transition-all duration-150 rounded"
          >
            WhatsApp
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 text-zinc-400 hover:text-gold"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <XIcon /> : <MenuIcon />}
        </button>
      </nav>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="md:hidden bg-zinc-950 border-t border-zinc-800 px-6 py-4 flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-zinc-300 hover:text-gold transition-colors py-3 border-b border-zinc-800 last:border-0"
            >
              {link.label}
            </a>
          ))}
          <a
            href={OFFICE.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 px-4 py-3 text-center border border-gold text-gold hover:bg-gold hover:text-zinc-950 transition-all rounded"
          >
            Falar pelo WhatsApp
          </a>
          <button
            onClick={toggle}
            className="mt-2 text-sm text-zinc-500 hover:text-gold transition-colors py-2"
          >
            {isDark ? "Modo Claro" : "Modo Escuro"}
          </button>
        </div>
      )}
    </header>
  );
}

function SunIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2m0 14v2M3 12H1m22 0h-2m-2.93-7.07-1.41 1.41M6.34 17.66l-1.41 1.41m12.73 0-1.41-1.41M6.34 6.34 4.93 4.93M12 7a5 5 0 1 1 0 10A5 5 0 0 1 12 7z" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 0 1 8.646 3.646 9.003 9.003 0 0 0 12 21a9.003 9.003 0 0 0 8.354-5.646z" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add components/layout/Navbar.tsx
git commit -m "feat: add Navbar with scroll blur, mobile drawer, and theme toggle"
```

---

### Task 9: WhatsAppButton

**Files:**
- Create: `components/layout/WhatsAppButton.tsx`

- [ ] **Step 1: Create `components/layout/WhatsAppButton.tsx`**

```typescript
import { OFFICE } from "@/lib/constants";

export function WhatsAppButton() {
  return (
    <a
      href={OFFICE.whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar pelo WhatsApp"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-gold hover:bg-gold-hover rounded-full flex items-center justify-center shadow-lg shadow-gold/30 transition-all duration-150 hover:scale-110"
    >
      <WhatsAppIcon />
    </a>
  );
}

function WhatsAppIcon() {
  return (
    <svg className="w-7 h-7 text-zinc-950" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add components/layout/WhatsAppButton.tsx
git commit -m "feat: add floating WhatsApp button"
```

---

### Task 10: Hero section

**Files:**
- Create: `components/sections/Hero.tsx`

- [ ] **Step 1: Create `components/sections/Hero.tsx`**

```typescript
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { OFFICE, LAWYER } from "@/lib/constants";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center grain overflow-hidden bg-zinc-950 dark:bg-zinc-950">
      {/* Balança silhouette background */}
      <div className="absolute inset-0 flex items-center justify-end pr-8 opacity-[0.04] pointer-events-none select-none" aria-hidden="true">
        <ScalesSVG />
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-zinc-950 via-zinc-950/95 to-zinc-900 pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full">
        {/* Text content */}
        <div>
          <p className="text-gold text-xs font-medium tracking-widest uppercase mb-6">
            Advocacia em Embu das Artes e Grande São Paulo
          </p>

          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-zinc-50 leading-tight mb-6">
            {OFFICE.slogan}
          </h1>

          <p className="text-zinc-400 text-lg leading-relaxed mb-10 max-w-lg">
            Escritório especializado em Direito Trabalhista, Cível e Previdenciário.
            Mais de 20 anos de atuação com comprometimento, ética e resultados.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button href={OFFICE.whatsappLink} variant="primary" className="text-base px-8 py-4">
              Falar pelo WhatsApp
            </Button>
            <Button href="#sobre" variant="secondary" className="text-base px-8 py-4">
              Conheça o Escritório
            </Button>
          </div>

          <div className="mt-12 pt-8 border-t border-zinc-800 flex items-center gap-6">
            <div>
              <p className="text-zinc-50 font-semibold text-2xl font-serif">20+</p>
              <p className="text-zinc-500 text-sm">anos de atuação</p>
            </div>
            <div className="w-px h-10 bg-zinc-800" />
            <div>
              <p className="text-zinc-50 font-semibold text-2xl font-serif">3</p>
              <p className="text-zinc-500 text-sm">áreas de especialização</p>
            </div>
            <div className="w-px h-10 bg-zinc-800" />
            <div>
              <p className="text-zinc-50 font-semibold text-2xl font-serif">SP</p>
              <p className="text-zinc-500 text-sm">Grande São Paulo</p>
            </div>
          </div>
        </div>

        {/* Photo */}
        <div className="relative flex justify-center lg:justify-end">
          <div className="relative w-80 h-96 md:w-96 md:h-[480px]">
            <div className="absolute inset-0 border border-gold/30 rounded translate-x-4 translate-y-4" aria-hidden="true" />
            <div className="relative w-full h-full rounded overflow-hidden border border-zinc-700">
              <Image
                src="/images/foto-dra.jpeg"
                alt={`${LAWYER.name} — ${LAWYER.title}`}
                fill
                className="object-cover object-top"
                priority
                sizes="(max-width: 768px) 320px, 384px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/40 to-transparent" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-600" aria-hidden="true">
        <span className="text-xs tracking-widest uppercase">Role</span>
        <div className="w-px h-8 bg-gradient-to-b from-zinc-600 to-transparent" />
      </div>
    </section>
  );
}

function ScalesSVG() {
  return (
    <svg viewBox="0 0 400 500" className="w-96 h-96 md:w-[500px] md:h-[500px] text-zinc-400" fill="currentColor">
      <rect x="195" y="20" width="10" height="380" />
      <circle cx="200" cy="20" r="12" />
      <rect x="100" y="150" width="200" height="6" rx="3" />
      <line x1="200" y1="156" x2="130" y2="200" stroke="currentColor" strokeWidth="4" />
      <line x1="200" y1="156" x2="270" y2="200" stroke="currentColor" strokeWidth="4" />
      <ellipse cx="130" cy="210" rx="40" ry="12" />
      <ellipse cx="270" cy="210" rx="40" ry="12" />
      <rect x="160" y="395" width="80" height="8" rx="2" />
    </svg>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add components/sections/Hero.tsx
git commit -m "feat: add Hero section with slogan, photo, CTAs, and scales silhouette"
```

---

### Task 11: About section

**Files:**
- Create: `components/sections/About.tsx`

- [ ] **Step 1: Create `components/sections/About.tsx`**

```typescript
import Image from "next/image";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { LAWYER } from "@/lib/constants";

export function About() {
  return (
    <section id="sobre" className="py-24 bg-zinc-950 dark:bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative aspect-[4/5] rounded overflow-hidden border border-zinc-800">
              <Image
                src="/images/sala-atendimento.avif"
                alt="Sala de atendimento — Santos Advocacia Especializada"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/30 to-transparent" aria-hidden="true" />
            </div>
            <div className="absolute -bottom-4 -right-4 w-48 h-32 rounded overflow-hidden border border-zinc-700 hidden lg:block">
              <Image
                src="/images/recepcao-escritorio.avif"
                alt="Recepção — Santos Advocacia Especializada"
                fill
                className="object-cover"
                sizes="192px"
              />
            </div>
          </div>

          {/* Text */}
          <div className="order-1 lg:order-2">
            <SectionTitle
              tag="Sobre o Escritório"
              title="Dra. Vanessa A. Santos"
            />

            <div className="space-y-4">
              {LAWYER.bio.map((paragraph, i) => (
                <p key={i} className="text-zinc-400 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Badges */}
            <div className="mt-8 flex flex-wrap gap-2">
              {LAWYER.badges.map((badge) => (
                <span
                  key={badge}
                  className="px-3 py-1 text-xs border border-gold/40 text-gold rounded-full"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add components/sections/About.tsx
git commit -m "feat: add About section with bio, office photo, and credential badges"
```

---

### Task 12: PracticeAreas section

**Files:**
- Create: `components/sections/PracticeAreas.tsx`

- [ ] **Step 1: Create `components/sections/PracticeAreas.tsx`**

```typescript
import { SectionTitle } from "@/components/ui/SectionTitle";
import { PRACTICE_AREAS, OFFICE } from "@/lib/constants";

export function PracticeAreas() {
  return (
    <section id="areas" className="py-24 bg-zinc-900 dark:bg-zinc-900">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle
          tag="Áreas de Atuação"
          title="Como podemos ajudá-lo"
          subtitle="Atuação focada e especializada nas áreas que mais impactam a vida das pessoas."
          centered
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
          {PRACTICE_AREAS.map((area) => (
            <article
              key={area.id}
              className="group bg-zinc-950 border border-zinc-800 rounded p-8 hover:border-gold/60 transition-all duration-200 hover:shadow-[0_0_30px_rgba(201,168,76,0.08)]"
            >
              <div className="w-10 h-10 rounded bg-gold/10 flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors">
                <ScaleIcon className="w-5 h-5 text-gold" />
              </div>

              <h3 className="font-serif text-xl text-zinc-50 mb-3">{area.title}</h3>
              <p className="text-zinc-500 text-sm leading-relaxed mb-6">{area.description}</p>

              <ul className="space-y-2">
                {area.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-2 text-sm text-zinc-400">
                    <span className="mt-1.5 w-1 h-1 rounded-full bg-gold flex-shrink-0" aria-hidden="true" />
                    {detail}
                  </li>
                ))}
              </ul>

              <a
                href="#contato"
                className="mt-8 inline-flex items-center gap-2 text-sm text-gold hover:text-gold-hover transition-colors"
              >
                Consulte agora
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ScaleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v.01M12 3c0 0-4 2-4 9H4l4 4 4-4h-4c0-6 4-8 4-8zm0 0c0 0 4 2 4 9h4l-4 4-4-4h4c0-6-4-8-4-8zM12 21v-9" />
    </svg>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add components/sections/PracticeAreas.tsx
git commit -m "feat: add PracticeAreas section with 3-column card grid"
```

---

### Task 13: Differentials section

**Files:**
- Create: `components/sections/Differentials.tsx`

- [ ] **Step 1: Create `components/sections/Differentials.tsx`**

```typescript
import { SectionTitle } from "@/components/ui/SectionTitle";
import { DIFFERENTIALS } from "@/lib/constants";

const ICONS: Record<string, React.FC<{ className?: string }>> = {
  calendar: ({ className }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
  person: ({ className }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  ),
  diploma: ({ className }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
    </svg>
  ),
  map: ({ className }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
};

export function Differentials() {
  return (
    <section className="py-24 bg-zinc-950 dark:bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle
          tag="Diferenciais"
          title="Por que escolher a Santos Advocacia"
          centered
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-4">
          {DIFFERENTIALS.map((item) => {
            const Icon = ICONS[item.icon];
            return (
              <div
                key={item.title}
                className="bg-zinc-900 border border-zinc-800 rounded p-8 text-center hover:border-gold/40 transition-colors"
              >
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-5">
                  <Icon className="w-6 h-6 text-gold" />
                </div>
                <h3 className="font-serif text-lg text-zinc-50 mb-3">{item.title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add components/sections/Differentials.tsx
git commit -m "feat: add Differentials section with 4 highlight cards"
```

---

### Task 14: ContactForm (Web3Forms)

**Files:**
- Create: `components/ui/ContactForm.tsx`

- [ ] **Step 1: Create `components/ui/ContactForm.tsx`**

```typescript
"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const AREAS = [
  "Direito Trabalhista",
  "Direito Cível",
  "Direito Previdenciário",
  "Outro",
];

interface FormData {
  name: string;
  phone: string;
  area: string;
  message: string;
}

export function ContactForm() {
  const [form, setForm] = useState<FormData>({ name: "", phone: "", area: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "",
          subject: `Novo contato via site — ${form.area || "Área não informada"}`,
          from_name: form.name,
          name: form.name,
          phone: form.phone,
          area: form.area,
          message: form.message,
          botcheck: "",
        }),
      });
      if (res.ok) {
        setStatus("success");
        setForm({ name: "", phone: "", area: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const inputClass = "w-full bg-zinc-900 border border-zinc-700 rounded px-4 py-3 text-zinc-50 placeholder-zinc-600 text-sm focus:outline-none focus:border-gold transition-colors";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <input type="hidden" name="access_key" value={process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? ""} />
      <input type="checkbox" name="botcheck" className="hidden" aria-hidden="true" />

      <div>
        <label htmlFor="name" className="block text-xs text-zinc-500 mb-1 uppercase tracking-wider">
          Nome completo *
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          value={form.name}
          onChange={handleChange}
          placeholder="Seu nome"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="phone" className="block text-xs text-zinc-500 mb-1 uppercase tracking-wider">
          Telefone *
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          required
          value={form.phone}
          onChange={handleChange}
          placeholder="(11) 99999-9999"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="area" className="block text-xs text-zinc-500 mb-1 uppercase tracking-wider">
          Área de interesse
        </label>
        <select
          id="area"
          name="area"
          value={form.area}
          onChange={handleChange}
          className={cn(inputClass, "cursor-pointer")}
        >
          <option value="">Selecione uma área</option>
          {AREAS.map((a) => (
            <option key={a} value={a}>{a}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block text-xs text-zinc-500 mb-1 uppercase tracking-wider">
          Mensagem
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={form.message}
          onChange={handleChange}
          placeholder="Descreva brevemente sua situação..."
          className={cn(inputClass, "resize-none")}
        />
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full py-3 bg-gold hover:bg-gold-hover text-zinc-950 font-medium text-sm rounded transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === "loading" ? "Enviando..." : "Enviar Mensagem"}
      </button>

      {status === "success" && (
        <p className="text-sm text-emerald-400 text-center">
          Mensagem enviada com sucesso! Entraremos em contato em breve.
        </p>
      )}
      {status === "error" && (
        <p className="text-sm text-red-400 text-center">
          Erro ao enviar. Tente pelo WhatsApp ou ligue para nós.
        </p>
      )}
    </form>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add components/ui/ContactForm.tsx
git commit -m "feat: add Web3Forms contact form with success/error states"
```

---

### Task 15: Contact section

**Files:**
- Create: `components/sections/Contact.tsx`

- [ ] **Step 1: Create `components/sections/Contact.tsx`**

```typescript
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ContactForm } from "@/components/ui/ContactForm";
import { OFFICE } from "@/lib/constants";

export function Contact() {
  return (
    <section id="contato" className="py-24 bg-zinc-900 dark:bg-zinc-900">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle
          tag="Contato"
          title="Fale conosco"
          subtitle="Agende uma consulta ou tire suas dúvidas. Respondemos pelo WhatsApp e e-mail."
          centered
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-4">
          {/* Form */}
          <div className="bg-zinc-950 border border-zinc-800 rounded p-8">
            <h3 className="font-serif text-xl text-zinc-50 mb-6">Envie uma mensagem</h3>
            <ContactForm />
          </div>

          {/* Contact data */}
          <div className="flex flex-col gap-6">
            <div className="bg-zinc-950 border border-zinc-800 rounded p-8">
              <h3 className="font-serif text-xl text-zinc-50 mb-6">Informações de contato</h3>
              <ul className="space-y-5">
                <li className="flex items-start gap-4">
                  <PhoneIcon className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-zinc-500 uppercase tracking-wider mb-0.5">WhatsApp</p>
                    <a href={OFFICE.whatsappLink} target="_blank" rel="noopener noreferrer" className="text-zinc-300 hover:text-gold transition-colors">
                      {OFFICE.whatsapp}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <PhoneIcon className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-zinc-500 uppercase tracking-wider mb-0.5">Telefone</p>
                    <a href={`tel:${OFFICE.phoneTel}`} className="text-zinc-300 hover:text-gold transition-colors">
                      {OFFICE.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <MailIcon className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-zinc-500 uppercase tracking-wider mb-0.5">E-mail</p>
                    <a href={`mailto:${OFFICE.email}`} className="text-zinc-300 hover:text-gold transition-colors break-all">
                      {OFFICE.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <MapPinIcon className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-zinc-500 uppercase tracking-wider mb-0.5">Endereço</p>
                    <a
                      href={`https://maps.google.com/?q=${encodeURIComponent(OFFICE.address.full)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-zinc-300 hover:text-gold transition-colors"
                    >
                      {OFFICE.address.street}<br />
                      {OFFICE.address.neighborhood}<br />
                      {OFFICE.address.city} – {OFFICE.address.state}, {OFFICE.address.zip}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <ClockIcon className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-zinc-500 uppercase tracking-wider mb-0.5">Horário</p>
                    <p className="text-zinc-300">{OFFICE.hours}</p>
                  </div>
                </li>
              </ul>

              <div className="mt-6 pt-6 border-t border-zinc-800 flex items-center gap-4">
                <a
                  href={OFFICE.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="text-zinc-500 hover:text-gold transition-colors"
                >
                  <InstagramIcon className="w-5 h-5" />
                </a>
                <a
                  href={OFFICE.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="text-zinc-500 hover:text-gold transition-colors"
                >
                  <FacebookIcon className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Google Maps */}
        <div className="mt-8 rounded overflow-hidden border border-zinc-800">
          <iframe
            src={OFFICE.mapsEmbed}
            width="100%"
            height="350"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Localização Santos Advocacia Especializada"
            className="grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
          />
        </div>
      </div>
    </section>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
    </svg>
  );
}

function MailIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
    </svg>
  );
}

function MapPinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
    </svg>
  );
}

function ClockIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add components/sections/Contact.tsx
git commit -m "feat: add Contact section with form, contact data, social icons, and map embed"
```

---

### Task 16: Footer

**Files:**
- Create: `components/layout/Footer.tsx`

- [ ] **Step 1: Create `components/layout/Footer.tsx`**

```typescript
import Image from "next/image";
import { OFFICE } from "@/lib/constants";

const NAV_LINKS = [
  { label: "Sobre", href: "#sobre" },
  { label: "Áreas de Atuação", href: "#areas" },
  { label: "Contato", href: "#contato" },
];

export function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <Image
              src="/images/logo-nome.png"
              alt="Santos Advocacia Especializada"
              width={200}
              height={50}
              className="h-12 w-auto mb-4"
            />
            <p className="text-zinc-500 text-sm italic mb-4">"{OFFICE.slogan}"</p>
            <div className="flex items-center gap-3">
              <a
                href={OFFICE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-zinc-600 hover:text-gold transition-colors"
              >
                <InstagramIcon className="w-5 h-5" />
              </a>
              <a
                href={OFFICE.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-zinc-600 hover:text-gold transition-colors"
              >
                <FacebookIcon className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-xs text-zinc-500 uppercase tracking-wider mb-4">Navegação</p>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-zinc-400 hover:text-gold transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs text-zinc-500 uppercase tracking-wider mb-4">Contato</p>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li>
                <a href={`tel:${OFFICE.phoneTel}`} className="hover:text-gold transition-colors">
                  {OFFICE.phone}
                </a>
              </li>
              <li>
                <a href={OFFICE.whatsappLink} target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">
                  {OFFICE.whatsapp} (WhatsApp)
                </a>
              </li>
              <li>
                <a href={`mailto:${OFFICE.email}`} className="hover:text-gold transition-colors break-all">
                  {OFFICE.email}
                </a>
              </li>
              <li className="text-zinc-600 mt-2">{OFFICE.address.city} – {OFFICE.address.state}</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-zinc-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-zinc-600">
          <p>© 2026 Santos Advocacia Especializada. Todos os direitos reservados.</p>
          <p>Este site tem caráter exclusivamente informativo e não configura consulta jurídica.</p>
        </div>
      </div>
    </footer>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
    </svg>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add components/layout/Footer.tsx
git commit -m "feat: add Footer with logo, nav links, contact info, and social icons"
```

---

### Task 17: app/page.tsx + next.config.ts update

**Files:**
- Modify: `app/page.tsx`

- [ ] **Step 1: Replace `app/page.tsx`**

```typescript
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { PracticeAreas } from "@/components/sections/PracticeAreas";
import { Differentials } from "@/components/sections/Differentials";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <PracticeAreas />
      <Differentials />
      <Contact />
    </>
  );
}
```

- [ ] **Step 2: Run TypeScript check**

```powershell
npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add app/page.tsx
git commit -m "feat: compose landing page with all sections"
```

---

### Task 18: Copy and rename images

**Files:**
- Create: `public/images/` (copy from `images/`)

- [ ] **Step 1: Copy and rename all images to `public/images/`**

Run each of these PowerShell commands:

```powershell
New-Item -ItemType Directory -Force "public\images"

Copy-Item "images\foto dra atualizada.jpeg"                       "public\images\foto-dra.jpeg"
Copy-Item "images\Logo fundo preto.PNG"                           "public\images\logo-fundo-preto.png"
Copy-Item "images\Logo dourado.png"                               "public\images\logo-dourado.png"
Copy-Item "images\Logo circular dourado.png"                      "public\images\logo-circular-dourado.png"
Copy-Item "images\Logo circular fundo preto.png"                  "public\images\logo-circular-fundo-preto.png"
Copy-Item "images\Logo só com o nome.png"                         "public\images\logo-nome.png"
Copy-Item "images\marca dágua.png"                                "public\images\marca-dagua.png"
Copy-Item "images\sala de atendimento da Dra.avif"                "public\images\sala-atendimento.avif"
Copy-Item "images\recepção escritório.avif"                       "public\images\recepcao-escritorio.avif"
Copy-Item "images\recepção escritório - sala de espera.avif"      "public\images\sala-espera.avif"
Copy-Item "images\entrada do escritório.avif"                     "public\images\entrada-escritorio.avif"
```

- [ ] **Step 2: Verify files are present**

```powershell
Get-ChildItem public\images
```

Expected: 11 files listed.

- [ ] **Step 3: Commit**

```bash
git add public/images/
git commit -m "feat: add office and lawyer images to public/images"
```

---

### Task 19: Environment files + final verification

**Files:**
- Create: `.env.local`
- Create: `.env.example`

- [ ] **Step 1: Create `.env.example`**

```bash
# Web3Forms — https://web3forms.com (free account)
NEXT_PUBLIC_WEB3FORMS_KEY=

# Google Analytics — https://analytics.google.com (optional, ex: G-XXXXXXXXXX)
NEXT_PUBLIC_GA_ID=
```

- [ ] **Step 2: Create `.env.local`** (not committed — leave values empty until keys are obtained)

```bash
NEXT_PUBLIC_WEB3FORMS_KEY=
NEXT_PUBLIC_GA_ID=
```

- [ ] **Step 3: Ensure `.env.local` is in `.gitignore`**

Verify `echo ".env.local" is present` in `.gitignore`. The default create-next-app `.gitignore` already includes it.

- [ ] **Step 4: Run full build**

```powershell
npm run build
```

Expected: `✓ Compiled successfully`. No type errors, no lint errors.

- [ ] **Step 5: Start production preview**

```powershell
npm run start
```

Open http://localhost:3000 and verify:
- Dark mode loads by default
- Navbar links scroll to correct sections
- Hero photo loads
- All 3 practice area cards visible
- 4 differential cards visible
- Contact form renders
- Google Maps shows (may be greyed until real embed URL is set)
- WhatsApp floating button visible
- Footer loads
- Light mode toggle works

- [ ] **Step 6: Update Google Maps embed URL**

In `lib/constants.ts`, replace the `mapsEmbed` placeholder with the real embed URL:

1. Go to https://maps.google.com
2. Search "Rua Cerqueira César, 841, Embu das Artes, SP"
3. Click Share → Embed a map → Copy HTML
4. Extract only the `src="..."` URL from the iframe
5. Replace the `mapsEmbed` value in `lib/constants.ts`

- [ ] **Step 7: Final commit**

```bash
git add .env.example
git commit -m "chore: add env example and complete project setup"
```

---

## Post-Deploy Checklist

After running `vercel --prod` or pushing to main:

1. **Web3Forms key:** Create free account at web3forms.com → get access key → add to Vercel environment variables as `NEXT_PUBLIC_WEB3FORMS_KEY`
2. **Google Analytics:** Create free GA4 property at analytics.google.com → copy `G-XXXXXXXXXX` ID → add to Vercel as `NEXT_PUBLIC_GA_ID` → add `<Script>` tag in `app/layout.tsx`
3. **Google Search Console:** Add property for `santosadvespecializada.com` → verify via DNS TXT record → submit sitemap at `https://santosadvespecializada.com/sitemap.xml`
4. **Google Business Profile:** Create/update profile at business.google.com with the office address
