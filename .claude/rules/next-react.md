## Server vs Client Components
- SEMPRE use Server Components por padrão.
- Adicione a diretiva `"use client"` APENAS em componentes que precisam de interatividade (ex: botões de menu mobile, animações de scroll, galerias interativas).

## Imagens e Performance (MUITO IMPORTANTE)
- NUNCA use a tag `<img>` nativa do HTML.
- SEMPRE use o componente `<Image />` do `next/image` para todas as fotos.
- Para imagens hero ou acima da dobra (LCP), use a propriedade `priority`.
- Defina `alt` texts descritivos em todas as imagens visando Acessibilidade (a11y) e SEO.

## Componentes de UI
- Priorize componentes do `shadcn/ui` para manter consistência (ex: botões, cards).
- NUNCA crie mais de um componente por arquivo.