## Tailwind CSS e Estilização
- SEMPRE use variáveis CSS do tema configuradas no `globals.css` (ex: `bg-background`, `text-primary`, `border-border`). NUNCA use cores hard-coded (como `bg-[#ff0000]`).
- O design deve ser Mobile First. Garanta que todas as seções funcionem perfeitamente em telas pequenas antes de escalar para desktop (`md:`, `lg:`).

## Estética e UI
- Estilo: Minimalista, limpo e acolhedor. O foco deve estar totalmente nas imagens dos produtos.
- Use o efeito de *glassmorphism* com moderação em elementos como a barra de navegação flutuante (`backdrop-blur-md bg-white/70`).
- Mantenha bordas suavemente arredondadas (`rounded-lg` ou `rounded-xl`).
- Não inclua seções de Perguntas Frequentes (FAQ) na estrutura da página. 
- O Call to Action (CTA) principal de todos os produtos deve sempre apontar para um link de WhatsApp, utilizando um ícone do Lucide React para reforçar a ação.