# 🧶 Saeko Artes — Catálogo de Amigurumis

Landing page e catálogo digital da **Saeko Artes**, um ateliê artesanal de amigurumis e esculturas em crochê de Mairinque (SP). Construído com **Next.js 16**, **React 19**, **TypeScript** e **Tailwind CSS v4**, o site apresenta as peças em uma vitrine editorial minimalista, calcula frete real pelos Correios e finaliza o pedido diretamente no WhatsApp — sem checkout, sem cadastro, sem banco de dados.

🔗 **Deploy:** [catalago-amigurumis.vercel.app](https://catalago-amigurumis.vercel.app/)
🐙 **Repositório:** [RaphaelOkuyama/catalago-amigurumis](https://github.com/RaphaelOkuyama/catalago-amigurumis)

---

## 📝 Descrição

O projeto é uma aplicação **100% front-end** (estática + Server Actions), sem API própria, autenticação ou persistência em banco. O fluxo de compra foi desenhado para um ateliê artesanal: o cliente monta o carrinho, simula o frete pelo CEP e é levado ao WhatsApp com o pedido já montado na mensagem — que é onde a venda realmente acontece.

A arquitetura segue **Server Components por padrão**, com `"use client"` restrito aos componentes que realmente precisam de interatividade (carrinho, animações de scroll, canvas 3D). As 28 peças do catálogo vivem em um arquivo de dados tipado (`src/lib/data.ts`) e cada produto ganha uma rota estática pré-renderizada via `generateStaticParams`.

O visual é **mobile-first**, com estética minimalista de galeria: tipografia monumental em Playfair Display, paleta neutra quente com acento *sakura*, scroll suave via Lenis e animações de entrada com Framer Motion.

---

## ✨ Funcionalidades

### 🎨 Hero com modelo 3D
- Acróstico animado **S.A.E.K.O.** (Singular, Artesanal, Escultura, Kawaii, Obra-prima) com revelação letra a letra
- Modelo 3D de amigurumi em crochê renderizado com **React Three Fiber** + **Drei**, com auto-rotação e órbita interativa
- Canvas carregado via `dynamic import` com `ssr: false` para não pesar no LCP
- `touch-action: pan-y` no mobile para que o scroll vertical da página nunca seja capturado pelo canvas
- CTA com efeito **magnético** que segue o cursor

### 🛍️ Vitrine de Produtos
- Grid responsivo (1 → 2 → 3 colunas) com todas as peças do catálogo
- Animação staggered de entrada conforme a seção entra na viewport
- Imagens otimizadas com `next/image`, `priority` nos primeiros itens e `sizes` explícito
- Alt texts descritivos por produto para acessibilidade e SEO

### 📄 Página de Produto
- Rota dinâmica `/produto/[slug]` com **geração estática** de todas as peças
- Metadata e Open Graph gerados por produto via `generateMetadata`
- Descrição, preço, tamanho e seletor de quantidade
- `notFound()` automático para slugs inexistentes

### 🛒 Carrinho (Drawer)
- Estado global gerenciado com **Zustand**
- Drawer lateral construído sobre o `Sheet` do shadcn/ui (Radix)
- Adicionar, remover e alterar quantidade com recálculo de subtotal em tempo real
- Badge com contador de itens no header
- Limpeza automática do frete quando o carrinho fica vazio

### 🚚 Simulador de Frete
- Cálculo de frete **real** via API do **Melhor Envio**, executado em uma **Server Action** (o token nunca chega ao browser)
- Máscara e validação de CEP no input
- Filtra apenas Correios (PAC e SEDEX) e retorna a opção mais barata, com prazo em dias úteis
- Tratamento explícito de CEP inválido, CEP sem cobertura e indisponibilidade do serviço
- CEP calculado é preservado ao reabrir o carrinho na mesma sessão

### 💬 Checkout via WhatsApp
- Botão **Finalizar no WhatsApp** monta a mensagem automaticamente com itens, quantidades, subtotal, frete estimado, CEP e total
- Seção de **encomendas personalizadas** com CTA próprio para orçamentos sob medida
- Botão flutuante de WhatsApp com efeito magnético, presente em todas as telas

### 🧭 Navegação e Scroll
- Header flutuante com *glassmorphism* que reage ao scroll
- Indicador de seção ativa via `IntersectionObserver` (Início / Produtos / Sobre)
- Scroll suave global com **Lenis**, incluindo navegação por âncora entre rotas
- Menu mobile em overlay
- `ScrollObserver` que limpa travas residuais de `overflow`/`pointer-events` deixadas por drawers ao trocar de rota

### 🔍 SEO e Acessibilidade
- `sitemap.xml` e `robots.txt` gerados dinamicamente, incluindo todas as páginas de produto
- Metadata completa com Open Graph e Twitter Card
- Idioma `pt-BR`, `aria-label` em elementos interativos e HTML semântico

---

## 🛠️ Tecnologias

### Core
- ![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white) **Next.js 16** — App Router, Server Components e Server Actions
- ![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB) **React 19**
- ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white) **TypeScript 5** — tipagem estrita, sem `any`

### Estilização
- ![Tailwind](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white) **Tailwind CSS v4** — tema via CSS custom properties em `oklch`
- **shadcn/ui + Radix UI** — Button e Sheet
- **tw-animate-css** — utilitários de animação
- **Lucide React** — ícones

### Animação e 3D
- **Framer Motion** — animações de entrada, stagger e efeito magnético
- **Lenis** — scroll suave e controle de âncoras
- **React Three Fiber + Drei + Three.js** — modelo 3D do hero

### Estado e Integrações
- **Zustand** — store do carrinho e do frete
- **Melhor Envio API** — cálculo de frete dos Correios via Server Action

### Fontes
- **Playfair Display** — títulos monumentais (`--font-display`)
- **Nunito** — textos, UI e labels (`--font-sans`)

---

## 🗂️ Estrutura de Pastas

```bash
catalago-amigurumis/
├── public/
│   ├── logo/                            # Logos da marca
│   ├── produtos/                        # Fotos dos amigurumis
│   ├── norasmah-04-giraffe-crochet/     # Modelo 3D (.fbx) do hero
│   ├── amigurumi.glb
│   └── sakura.svg
├── src/
│   ├── app/
│   │   ├── layout.tsx                   # Layout raiz — fontes, metadata, header/footer, providers
│   │   ├── page.tsx                     # Home — Hero, Vitrine, Encomendas, Sobre
│   │   ├── globals.css                  # Tema Tailwind v4 (tokens em oklch)
│   │   ├── robots.ts                    # robots.txt dinâmico
│   │   ├── sitemap.ts                   # sitemap.xml dinâmico
│   │   ├── actions/
│   │   │   └── frete.ts                 # Server Action — cálculo de frete (Melhor Envio)
│   │   └── produto/
│   │       └── [slug]/
│   │           ├── page.tsx             # Página de produto (estática + metadata)
│   │           └── product-page-client.tsx
│   ├── components/
│   │   ├── header.tsx                   # Header flutuante com seção ativa e carrinho
│   │   ├── footer.tsx                   # Footer + botão flutuante de WhatsApp
│   │   ├── hero-section.tsx             # Hero com acróstico animado
│   │   ├── hero-canvas.tsx              # Canvas 3D (React Three Fiber)
│   │   ├── product-vitrine.tsx          # Grid principal de produtos
│   │   ├── product-gallery.tsx          # Galeria alternativa com cards
│   │   ├── product-card.tsx             # Card individual de produto
│   │   ├── custom-orders-section.tsx    # CTA de encomendas personalizadas
│   │   ├── about-section.tsx            # Seção "Sobre" com diferenciais da marca
│   │   ├── cart-drawer.tsx              # Drawer do carrinho + checkout no WhatsApp
│   │   ├── shipping-simulator.tsx       # Simulador de frete por CEP
│   │   ├── magnetic-button.tsx          # Wrapper com efeito magnético
│   │   ├── smooth-scroll-provider.tsx   # Provider do Lenis
│   │   ├── scroll-observer.tsx          # Reset de travas de scroll entre rotas
│   │   └── ui/                          # Componentes shadcn/ui (button, sheet)
│   ├── lib/
│   │   ├── data.ts                      # Catálogo de produtos (fonte única de verdade)
│   │   ├── cart-store.ts                # Store Zustand + helpers de preço
│   │   └── utils.ts                     # cn() e utilitários
│   └── types/
│       └── product.ts                   # Interface AmigurumiProduct
├── components.json
├── next.config.ts
├── tsconfig.json
└── package.json
```

---

## 🚀 Como Rodar Localmente

### Pré-requisitos

- **Node.js** v20+
- **npm** (ou pnpm / yarn)
- Um token da **API do Melhor Envio** (opcional — sem ele, apenas o simulador de frete fica indisponível)

### Passo a passo

**1. Clone o repositório**
```bash
git clone https://github.com/RaphaelOkuyama/catalago-amigurumis.git
cd catalago-amigurumis
```

**2. Instale as dependências**
```bash
npm install
```

**3. Configure as variáveis de ambiente**

Crie um arquivo `.env.local` na raiz:

```env
# Token da API do Melhor Envio (usado apenas no servidor, na Server Action de frete)
MELHOR_ENVIO_TOKEN=seu_token_aqui
```

> 🔒 O token é lido exclusivamente em `src/app/actions/frete.ts`, que roda no servidor. Ele **nunca** é exposto ao cliente — por isso não use o prefixo `NEXT_PUBLIC_`.

**4. Inicie o servidor de desenvolvimento**
```bash
npm run dev
```

O site estará disponível em: `http://localhost:3000`

---

## 📦 Scripts Disponíveis

| Script | Descrição |
|--------|-----------|
| `npm run dev` | Inicia o servidor em modo de desenvolvimento |
| `npm run build` | Cria a versão otimizada para produção |
| `npm start` | Inicia o servidor de produção |
| `npm run lint` | Executa a verificação de código (ESLint) |

---

## 🧩 Como Adicionar um Produto

Todo o catálogo vem de `src/lib/data.ts`. Para incluir uma peça nova:

**1.** Adicione a foto em `public/produtos/` (fundo neutro, formato quadrado).

**2.** Insira um novo objeto no array `products`:

```ts
{
  id: "29",
  slug: "nome-da-peca",              // usado na URL: /produto/nome-da-peca
  name: "Nome da Peça",
  price: "R$ 120,00",                // formato BRL — parseado pelo carrinho
  size: "20cm",                      // opcional
  description: "Descrição da peça...",
  imageUrl: "/produtos/nome-da-peca.png",
}
```

A vitrine, a página de produto, o sitemap e o carrinho passam a reconhecer a peça automaticamente — não há nenhum outro arquivo para editar.

---

## 📬 Contato

Desenvolvido por **Raphael Okuyama**

- 🌐 Portfólio: [portfolio-raphael-okuyama.vercel.app](https://portfolio-raphael-okuyama.vercel.app)
- 💼 LinkedIn: [raphael-okuyama](https://www.linkedin.com/in/raphael-okuyama/)
- 🐙 GitHub: [@RaphaelOkuyama](https://github.com/RaphaelOkuyama)

---

## 📄 Licença

Este projeto está licenciado sob a **MIT License**. Consulte o arquivo [LICENSE](./LICENSE) para mais detalhes.

> ⚠️ A licença cobre o **código-fonte**. As imagens dos produtos, o logo e os textos da marca **Saeko Artes** não estão incluídos e permanecem propriedade da autora das peças.

---

Copyright © 2026 **Raphael Okuyama**
