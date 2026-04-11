## Regras de TypeScript

- **Tipagem Estrita:** SEMPRE use TypeScript. NUNCA use `any`. Se o tipo for desconhecido em um primeiro momento, use `unknown` e faça a checagem de tipo.
- **Interfaces e Tipos:** - Use `interface` ou `type` para definir as `Props` de todos os componentes React.
  - Crie modelos de dados claros para os produtos. Exemplo: defina uma interface `AmigurumiProduct` contendo `id`, `name`, `description`, `imageUrl` e `whatsappText`.
- **Nomenclatura:**
  - Use `PascalCase` para componentes, interfaces e tipos (ex: `ProductCard`, `AmigurumiProps`).
  - Use `camelCase` para funções, variáveis e instâncias (ex: `formatPrice`, `isLoading`).
  - Nomes de booleanos devem ser prefixados com verbos (ex: `isOpen`, `hasError`, `isHovered`).
- **Exportação:** Prefira exportações nomeadas (`export function Component...`) em vez de `export default`, exceto nas páginas obrigatórias do Next.js (`page.tsx` e `layout.tsx`).
- **Arrays e Objetos:** Ao mapear listas (como a galeria de produtos), garanta que a tipagem do array esteja correta e que a prop `key` seja sempre fornecida.