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

## Publicação na Vercel

Este projeto é uma aplicação frontend estática e não precisa de uma API para o deploy. Para ligar as publicações ao GitHub:

1. Na Vercel, importe o repositório `dsanches06/meu-portfolio`.
2. Use a pasta raiz do repositório como **Root Directory**.
3. Configure **Build Command** como `npm run build` e **Output Directory** como `dist`.
4. Conclua a importação. A Vercel pode então criar um deploy por cada push ao repositório.

O `vercel.json` encaminha os pedidos das rotas da aplicação para `index.html`, permitindo que o React Router funcione também ao abrir ou atualizar diretamente uma rota.

O Tailwind CSS está integrado através do plugin oficial do Vite (`@tailwindcss/vite`) e da importação `@import "tailwindcss";` em `src/index.css`. No Tailwind CSS 4, não é necessário criar `tailwind.config.js` para começar a usar as classes utilitárias.

## Estrutura da interface

- `src/pages/MainLayout.tsx`: estrutura partilhada da página, com cabeçalho, conteúdo e rodapé.
- `src/pages/AboutPage.tsx`: página Sobre, acessível pela rota `/sobre`, com ligação para descarregar o currículo.
- `src/pages/JourneyPage.tsx`: percurso académico e profissional na rota `/percurso`.
- `src/pages/SkillsPage.tsx`: página completa de competências na rota `/competencias`.
- `src/components/ui/`: elementos reutilizáveis, incluindo navegação, alternador de tema e placeholders.
- `src/pages/HomePage.tsx`: página inicial do portefólio.
- `src/components/home/HomeSkeleton.tsx`: placeholders com dimensões próximas das secções reais para reduzir saltos de layout durante carregamentos.

`HomePage` recebe a propriedade `isLoading`; ao integrar uma API, apresenta o skeleton enquanto os dados estiverem a carregar.

## Publicação no GitHub

O `.gitignore` exclui dependências instaladas, builds, ficheiros locais e variáveis de ambiente. Não publiques segredos; se adicionares variáveis, mantém os valores reais em ficheiros `.env` locais e partilha apenas nomes de variáveis num `.env.example`.
