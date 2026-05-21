# Santos Advocacia Especializada — Design Spec

**Data:** 2026-05-20
**Domínio:** santosadvespecializada.com
**Stack:** Next.js 14+ (App Router) · TypeScript · TailwindCSS · Vercel

---

## 1. Dados do Escritório

| Campo | Valor |
|---|---|
| Nome oficial | Santos Advocacia Especializada |
| Advogada | Dra. Vanessa A. Santos |
| OAB | Não exibir |
| CNPJ | Não exibir |
| Endereço | Rua Cerqueira César, 841 - Jardim Santa Tereza, Embu das Artes - SP, 06813-000 |
| Telefone | (11) 4149-3421 |
| WhatsApp | (11) 97382-0441 |
| E-mail | contato@santosadvespecializada.com |
| Horário | Segunda a Sexta, 09h às 18h |
| Instagram | https://www.instagram.com/santosadvespecializada/ |
| Facebook | https://www.facebook.com/santosadvespecializada/ |
| Slogan | "Direito não é favor." |

---

## 2. Áreas de Atuação

1. **Direito Trabalhista** — rescisões, horas extras, assédio, FGTS, ações na Justiça do Trabalho
2. **Direito Cível** — contratos, cobranças, responsabilidade civil, indenizações
3. **Direito Previdenciário** — aposentadorias, benefícios INSS, revisões, BPC/LOAS

---

## 3. Ativos Disponíveis

| Arquivo | Uso |
|---|---|
| `images/foto dra atualizada.jpeg` | Foto principal da Dra. Vanessa — Hero e Sobre |
| `images/Logo fundo preto.PNG` | Logo principal — Navbar (dark mode) |
| `images/Logo dourado.png` | Logo alternativo — uso em fundos escuros com destaque |
| `images/Logo circular dourado.png` | Favicon / ícone circular |
| `images/Logo circular fundo preto.png` | Avatar redes sociais / Open Graph |
| `images/Logo só com o nome.png` | Footer |
| `images/marca dágua.png` | Marca d'água decorativa em backgrounds |
| `images/sala de atendimento da Dra.avif` | Foto interna — seção Sobre |
| `images/recepção escritório.avif` | Foto interna — seção Sobre |
| `images/recepção escritório - sala de espera.avif` | Foto interna — seção Sobre |
| `images/entrada do escritório.avif` | Foto externa — seção Sobre ou Hero background |

---

## 4. Identidade Visual — Dark Luxe

### Paleta de Cores

```
Background primário:  #09090B  (zinc-950)
Background secundário: #18181B  (zinc-900)
Background terciário:  #27272A  (zinc-800)
Texto primário:        #FAFAFA  (zinc-50)
Texto secundário:      #A1A1AA  (zinc-400)
Accent / Dourado:      #C9A84C
Dourado hover:         #E2C069
Borda sutil:           #3F3F46  (zinc-700)
```

### Tipografia

```
Display / Headings: Playfair Display (serif) — Google Fonts
Body / UI:          Inter (sans-serif) — Google Fonts
```

### Efeitos Visuais

- Textura grain sutil no fundo do Hero (CSS noise SVG, opacidade 3–5%)
- Silhueta da balança da justiça em `zinc-800` / opacidade 4–6% no Hero
- `backdrop-blur` na Navbar ao fazer scroll
- Hover nos cards: borda dourada + box-shadow dourado tênue
- Botões: transição `150ms ease` no background/border-color

---

## 5. Estrutura de Páginas e Componentes

### Rota única: `app/page.tsx` (landing page)

```
app/
  layout.tsx          ← metadata global, fontes, analytics placeholder
  page.tsx            ← composição das seções
  globals.css         ← variáveis CSS, resets
  sitemap.ts          ← sitemap gerado via Next.js nativo

components/
  layout/
    Navbar.tsx
    Footer.tsx
    WhatsAppButton.tsx  ← botão flutuante fixo

  sections/
    Hero.tsx
    About.tsx
    PracticeAreas.tsx
    Differentials.tsx
    Contact.tsx

  ui/
    Button.tsx
    SectionTitle.tsx
    PracticeAreaCard.tsx
    ContactForm.tsx

lib/
  constants.ts        ← dados do escritório (telefone, endereço, etc.)
  metadata.ts         ← generateMetadata helper

public/
  images/             ← copiar assets aqui
  sitemap.xml         ← gerado via next-sitemap ou route handler
  robots.txt
  favicon.ico         ← derivado do Logo circular dourado
```

---

## 6. Seções Detalhadas

### 6.1 Navbar

- **Posição:** `fixed top-0`, `z-50`
- **Background:** transparente → `zinc-950/90 backdrop-blur-md` ao scroll (via `IntersectionObserver` ou scroll event)
- **Esquerda:** `Logo fundo preto.PNG` — altura 40px
- **Direita:** links âncora `#sobre`, `#areas`, `#contato` + CTA "WhatsApp" com borda dourada
- **Mobile:** hamburguer → drawer lateral com os mesmos links
- **Acessibilidade:** `aria-label` no hamburguer, `role="navigation"`

### 6.2 Hero

- **Layout:** duas colunas em desktop (texto | foto), coluna única no mobile
- **Background:** `zinc-950` + grain texture SVG inline + silhueta balança 4% opacidade
- **Conteúdo esquerdo:**
  - Tag linha: "Advocacia em Embu das Artes e Grande São Paulo"
  - H1: "Direito não é favor."
  - Subtítulo: texto sobre o escritório (gerado com base na bio)
  - CTA primário: "Falar pelo WhatsApp" → `wa.me/5511973820441`
  - CTA secundário: "Conheça o Escritório" → âncora `#sobre`
- **Conteúdo direito:**
  - `foto dra atualizada.jpeg` com `object-cover`, moldura com borda dourada (2px) e sombra dourada tênue
- **SEO:** H1 único na página, texto com palavras-chave distribuídas

### 6.3 Sobre o Escritório (`#sobre`)

- **Layout:** alternado — texto esquerdo / foto direita no desktop
- **Texto:** bio completa da Dra. Vanessa (20+ anos, ESA, docência, colunista, CONSEG)
- **Foto:** `sala de atendimento da Dra.avif`
- **Badges:** chips com destaque dourado
  - "Formada em 2004"
  - "Coordenadora ESA Embu das Artes (2016–2020)"
  - "Docente em Direito"
  - "Colunista Jurídica"
- **Galeria discreta:** miniaturas clicáveis de `recepção escritório.avif` e `entrada do escritório.avif`

### 6.4 Áreas de Atuação (`#areas`)

- **Layout:** grid 3 colunas desktop / 1 coluna mobile
- **Card:** fundo `zinc-900`, borda `zinc-700`, padding generoso
  - Ícone SVG dourado (escala, balança, documento)
  - H3 com nome da área
  - Parágrafo descritivo com casos típicos
  - Link "Consulte agora" → âncora `#contato`
- **Hover:** borda dourada + `box-shadow: 0 0 20px #C9A84C20`

### 6.5 Diferenciais

- **Layout:** 4 blocos em linha desktop / 2×2 mobile
- **Fundo:** `zinc-900` (contraste de seção)
- **Itens:**
  1. "20+ Anos de Experiência" — ícone calendário
  2. "Atendimento Personalizado" — ícone pessoa
  3. "Especialização Comprovada" — ícone diploma
  4. "Presença Regional" — ícone mapa

### 6.6 Contato (`#contato`)

- **Layout:** duas colunas (formulário | dados diretos) + mapa abaixo
- **Formulário (Web3Forms):**
  - Campos: Nome, Telefone, Área de interesse (select), Mensagem
  - Submit: botão dourado "Enviar Mensagem"
  - Estado de sucesso/erro inline
  - `access_key` via variável de ambiente `NEXT_PUBLIC_WEB3FORMS_KEY`
- **Dados diretos:**
  - WhatsApp clicável com ícone
  - Telefone clicável (`tel:`)
  - E-mail clicável (`mailto:`)
  - Endereço com link Google Maps
  - Horário de atendimento
  - Ícones Instagram e Facebook
- **Mapa:** Google Maps embed (iframe) da Rua Cerqueira César, 841 — largura total, altura 350px

### 6.7 Footer

- **Colunas:** Logo + nome | Links rápidos | Contato + Redes
- **Logo:** `Logo só com o nome.png`
- **Slogan:** "Direito não é favor."
- **Redes:** ícones Instagram e Facebook
- **Copyright:** "© 2026 Santos Advocacia Especializada. Todos os direitos reservados."
- **Sem:** OAB, CNPJ

### 6.8 Botão Flutuante WhatsApp

- **Posição:** `fixed bottom-6 right-6`, `z-50`
- **Visual:** círculo dourado, ícone WhatsApp branco, `box-shadow` dourado
- **Link:** `https://wa.me/5511973820441`
- **Acessibilidade:** `aria-label="Falar pelo WhatsApp"`

---

## 7. SEO

### Metadata (`app/layout.tsx`)

```typescript
title: "Santos Advocacia Especializada | Advogada em Embu das Artes"
description: "Escritório de advocacia especializado em Direito Trabalhista, Cível e Previdenciário. Dra. Vanessa A. Santos — mais de 20 anos de atuação em Embu das Artes e Grande São Paulo."
keywords: ["advogado Embu das Artes", "advocacia trabalhista SP", "advogado previdenciário", "Santos Advocacia", "Vanessa Santos advogada", "escritório de advocacia Embu das Artes"]
canonical: "https://santosadvespecializada.com"
```

### Open Graph

```typescript
og:title    → mesmo do title
og:description → mesmo do description
og:image    → /images/Logo circular fundo preto.png (1200×630 recomendado — adaptar)
og:url      → https://santosadvespecializada.com
og:type     → website
og:locale   → pt_BR
```

### Twitter Cards

```typescript
twitter:card        → summary_large_image
twitter:title       → mesmo do og:title
twitter:description → mesmo do og:description
twitter:image       → mesmo do og:image
```

### Schema.org (JSON-LD em `app/layout.tsx`)

```json
{
  "@context": "https://schema.org",
  "@type": ["LegalService", "LocalBusiness"],
  "name": "Santos Advocacia Especializada",
  "description": "Escritório de advocacia especializado em Direito Trabalhista, Cível e Previdenciário.",
  "url": "https://santosadvespecializada.com",
  "telephone": "+55-11-4149-3421",
  "email": "contato@santosadvespecializada.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Rua Cerqueira César, 841",
    "addressLocality": "Embu das Artes",
    "addressRegion": "SP",
    "postalCode": "06813-000",
    "addressCountry": "BR"
  },
  "openingHours": "Mo-Fr 09:00-18:00",
  "employee": {
    "@type": "Person",
    "name": "Vanessa A. Santos",
    "jobTitle": "Advogada"
  },
  "areaServed": ["Embu das Artes", "Grande São Paulo"],
  "priceRange": "$$",
  "sameAs": [
    "https://www.instagram.com/santosadvespecializada/",
    "https://www.facebook.com/santosadvespecializada/"
  ]
}
```

### Outros

- `public/robots.txt` — permite crawl, aponta sitemap
- `public/sitemap.xml` — gerado via `app/sitemap.ts` (Next.js nativo)
- `<html lang="pt-BR">`
- Headings semânticos: único H1 no Hero, H2 em cada seção, H3 nos cards
- `alt` descritivos em todas as imagens
- `loading="lazy"` em imagens abaixo do fold

---

## 8. Performance

- `next/image` para todas as imagens (automático WebP/AVIF, lazy, blur placeholder)
- Fontes via `next/font/google` (sem FOUT)
- Sem bibliotecas de animation pesadas — CSS transitions puras
- `dynamic import` apenas se necessário (nenhum componente pesado identificado)
- Google Maps via iframe lazy (`loading="lazy"`)

---

## 9. Variáveis de Ambiente

```bash
# .env.local
NEXT_PUBLIC_WEB3FORMS_KEY=    # chave gratuita em web3forms.com
NEXT_PUBLIC_GA_ID=            # ex: G-XXXXXXXXXX (preencher após criar conta)
```

---

## 10. Modo Claro (Light Mode)

Toggle no Navbar. Versão light:

```
Background: #FAFAFA / #F4F4F5
Texto:       #09090B
Accent:      #C9A84C (mantém o dourado)
Borda:       #E4E4E7
```

Implementado via `class="dark"` no `<html>` + variáveis CSS (`--bg`, `--text`, etc.) + `localStorage` para persistência.

---

## 11. Acessibilidade

- Contraste mínimo WCAG AA em todos os textos
- Navegação por teclado funcional (focus-visible)
- `aria-label` em todos os botões icônicos
- `role="main"` no conteúdo principal
- Skip link "Pular para o conteúdo" no topo

---

## 12. Deploy e Pós-deploy

1. `vercel --prod` ou push para `main` (auto-deploy)
2. Configurar domínio `santosadvespecializada.com` no painel da Vercel
3. Criar conta no Google Analytics → copiar ID → adicionar em variável de ambiente
4. Adicionar site no Google Search Console → verificar via meta tag ou DNS
5. Submeter sitemap em Search Console: `https://santosadvespecializada.com/sitemap.xml`
6. Criar/atualizar perfil no Google Business Profile (Embu das Artes)
