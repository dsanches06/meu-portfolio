import clickupBotImage from '../assets/clickup-bot.png'
import clickupImage from '../assets/clickup.png'
import expenseTrackerImage from '../assets/expense-tracker.png'
import fitPlanImage from '../assets/fitplan.png'
import gestaoTorneioImage from '../assets/gestao-torneio.png'
import grhImage from '../assets/grh.png'
import jogoQuatroImage from '../assets/jogo-quatro.png'
import jogoTorreImage from '../assets/jogo-torre.png'
import netflixCloneImage from '../assets/netflix-clone.png'
import parqueImage from '../assets/parque.png'
import smartBistroImage from '../assets/smartbistro.png'
import travelWorldImage from '../assets/travel-world.png'

export type Project = {
  title: string
  description: string
  technologies: string[]
  image?: string
  liveUrl?: string
  githubUrl?: string
}

export const projects: Project[] = [
  {
    title: 'FitPlan AI',
    description:
      'Cria avaliações e planos personalizados de treino e alimentação com um questionário em três etapas, resultados em PDF e apoio de IA.',
    technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'Groq', 'Gemini', 'jsPDF'],
    image: fitPlanImage,
    liveUrl: 'https://fit-plan-theta.vercel.app/',
    githubUrl: 'https://github.com/dsanches06/fit-plan',
  },
  {
    title: 'TravelWorld',
    description:
      'Explora países num mapa interativo, pesquisa por continente, guarda favoritos e consulta o clima.',
    technologies: ['React', 'TypeScript', 'D3-Geo', 'Open-Meteo', 'countries.dev'],
    image: travelWorldImage,
    liveUrl: 'https://travel-world-sooty-phi.vercel.app/',
    githubUrl: 'https://github.com/dsanches06/travel-world',
  },
  {
    title: 'SmartBistro AI',
    description:
      'Gestão de restaurante com cinco agentes de IA via Claude, chatbot em tempo real e API REST para pedidos.',
    technologies: ['React', 'JavaScript', 'Node.js', 'Claude API', 'MySQL'],
    image: smartBistroImage,
    liveUrl: 'https://smartbistro.vercel.app/',
    githubUrl: 'https://github.com/dsanches06/SmartBistro_AI',
  },
  {
    title: 'ClickUp Bot',
    description:
      'Assistente de produtividade feito em React e integrado com Groq para apoiar a gestão de tarefas.',
    technologies: ['React', 'JavaScript', 'Node.js', 'Groq API', 'MySQL'],
    image: clickupBotImage,
    liveUrl: 'https://clickup-bot.vercel.app/dashboard',
    githubUrl: 'https://github.com/dsanches06/M7_Projeto_GEN_IA',
  },
  {
    title: 'Expense Tracker',
    description:
      'Controla receitas e despesas num dashboard com filtros, histórico, categorias e preferências pessoais.',
    technologies: ['React', 'JavaScript', 'Vite', 'Node.js', 'React Query'],
    image: expenseTrackerImage,
    liveUrl: 'https://m6-projeto-expense-tracker.vercel.app/',
    githubUrl: 'https://github.com/dsanches06/M6_Projeto_Expense_Tracker',
  },
  {
    title: 'Interface Netflix',
    description:
      'Recriação da interface principal da Netflix, com layout responsivo, Flexbox e estilos em CSS3.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'jQuery'],
    image: netflixCloneImage,
    githubUrl:
      'https://github.com/dsanches06/Criar-Interface-Netflix-Digital-Innovation',
  },
  {
    title: 'Problema do Quatro',
    description:
      'Jogo de tabuleiro com um adversário computador que procura jogadas usando o algoritmo Alfa-Beta.',
    technologies: ['Common Lisp', 'IA', 'Alfa-Beta'],
    image: jogoQuatroImage,
    githubUrl: 'https://github.com/dsanches06/problema-do-quatro',
  },
  {
    title: 'Jogo da Torre — IA',
    description:
      'Projeto académico de inteligência artificial baseado no jogo da torre e em movimentos num tabuleiro de xadrez.',
    technologies: ['Common Lisp', 'IA'],
    image: jogoTorreImage,
    githubUrl: 'https://github.com/dsanches06/Jogo-da-Torre-IA',
  },
  {
    title: 'Gestorneio',
    description:
      'Aplicação web para gerir torneios desportivos e sociais, equipas, modalidades e estatísticas.',
    technologies: ['JavaScript', 'Node.js', 'MySQL', 'REST API'],
    image: gestaoTorneioImage,
    githubUrl: 'https://github.com/dsanches06/Gestorneio',
  },
  {
    title: 'Parque Biológico',
    description:
      'Calcula percursos a pé ou de bicicleta, otimizando a distância ou o custo, e permite emitir bilhetes.',
    technologies: ['Java', 'JavaFX', 'Grafos', 'Otimização de percursos'],
    image: parqueImage,
    githubUrl: 'https://github.com/dsanches06/ParqueBiologico',
  },
  {
    title: 'Projeto GRH',
    description:
      'Sistema de avaliação de desempenho com dashboard, gráficos, operações sobre funcionários e ranking.',
    technologies: ['Java', 'JavaFX', 'Gestão de Recursos Humanos'],
    image: grhImage,
    githubUrl: 'https://github.com/dsanches06/ProjetoGRH',
  },
  {
    title: 'Gestão de Tarefas e Projetos',
    description:
      'Plataforma full-stack com API REST para gerir tarefas, utilizadores, projetos, sprints e comentários.',
    technologies: ['TypeScript', 'Node.js', 'Express', 'MySQL', 'REST API'],
    image: clickupImage,
    githubUrl: 'https://github.com/dsanches06/M5_Mini_Projeto',
  },
]
