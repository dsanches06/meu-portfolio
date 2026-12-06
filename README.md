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

## Publicação no GitHub

O `.gitignore` exclui dependências instaladas, builds, ficheiros locais e variáveis de ambiente. Não publiques segredos; se adicionares variáveis, mantém os valores reais em ficheiros `.env` locais e partilha apenas nomes de variáveis num `.env.example`.
