# Portefólio | Danilson Sanches

Portefólio pessoal desenvolvido com React, TypeScript, Vite e Tailwind CSS 4.

## Requisitos

- Node.js e npm

## Desenvolvimento

```bash
npm ci
npm run dev
```

## Verificações e build

```bash
npm run lint
npm run build
npm run preview
```

O Tailwind CSS está integrado através do plugin oficial do Vite (`@tailwindcss/vite`) e da importação `@import "tailwindcss";` em `src/index.css`. No Tailwind CSS 4, não é necessário criar `tailwind.config.js` para começar a usar as classes utilitárias.

## Estrutura da interface

- `src/pages/MainLayout.tsx`: estrutura partilhada da página, com cabeçalho, conteúdo e rodapé.
- `src/components/ui/`: elementos reutilizáveis, incluindo navegação, alternador de tema e placeholders.
- `src/pages/HomePage.tsx`: página inicial do portefólio.
- `src/components/home/HomeSkeleton.tsx`: placeholders com dimensões próximas das secções reais para reduzir saltos de layout durante carregamentos.

`HomePage` recebe a propriedade `isLoading`; ao integrar uma API, apresenta o skeleton enquanto os dados estiverem a carregar.

## Publicação no GitHub

O `.gitignore` exclui dependências instaladas, builds, ficheiros locais e variáveis de ambiente. Não publiques segredos; se adicionares variáveis, mantém os valores reais em ficheiros `.env` locais e partilha apenas nomes de variáveis num `.env.example`.
