import type { Locale } from './locales';

// Professional copy is based on the profile revision recorded in ADR 0003.
export const profile = {
  name: 'Felipe Mori',
  github: 'https://github.com/fmatheusog',
  linkedin: 'https://www.linkedin.com/in/felipemmmori/',
  email: 'mailto:fmatheusog@gmail.com',
};

export const finance = {
  name: 'Finance Copilot',
  version: 'v1.0.0',
  demo: 'https://fmatheusog.github.io/finance-copilot/',
  release: 'https://github.com/fmatheusog/finance-copilot/releases/tag/v1.0.0',
  recordings: {
    en: 'https://github.com/fmatheusog/finance-copilot/blob/1ac716af86d7c83e85cbee942421017bbf2dddc8/packages/evals/demo/answers/aurora-revenue-may.json',
    'pt-br': 'https://github.com/fmatheusog/finance-copilot/blob/1ac716af86d7c83e85cbee942421017bbf2dddc8/packages/evals/demo/answers/aurora-best-month.json',
  },
};

export const projects = [
  { name: 'Payments Ledger', slug: 'payments-ledger' },
  { name: 'Feature Flags Platform', slug: 'feature-flags-platform' },
  { name: 'Fleet Tracking', slug: 'fleet-tracking' },
] as const;

type HomeCopy = {
  role: string;
  intro: string;
  location: string;
  featured: string;
  summary: string;
  demo: string;
  release: string;
  screenshotAlt: string;
  caption: string;
  recording: string;
  projects: string;
  progress: string;
  contact: string;
};

export const homeCopy = {
  en: {
    role: 'Senior Software Engineer',
    intro: 'I focus on frontend architecture with React and TypeScript, and have full-stack experience building financial dashboards and reporting with C#/.NET and SQL Server.',
    location: 'Brazil (UTC−3) · Remote',
    featured: 'Featured personal project',
    summary: 'Ask questions about a store’s finances and trace the numbers in each answer back to the underlying query. The public demo replays recorded answers using fictional store data.',
    demo: 'Open the Finance Copilot demo',
    release: 'View release',
    screenshotAlt: 'The Finance Copilot demo shows the May 2026 gross revenue answer next to the SQL query behind the highlighted total.',
    caption: 'May 2026 gross revenue was R$ 168,486.58 for Aurora Livros, a fictional bookstore.',
    recording: 'Source recording',
    projects: 'More personal projects',
    progress: 'In progress',
    contact: 'Contact',
  },
  'pt-br': {
    role: 'Engenheiro de software sênior',
    intro: 'Meu foco é arquitetura frontend com React e TypeScript. Tenho experiência full stack na criação de painéis financeiros e relatórios com C#/.NET e SQL Server.',
    location: 'Brasil (UTC−3) · Remoto',
    featured: 'Projeto pessoal em destaque',
    summary: 'Faça perguntas sobre as finanças de uma loja e confira a consulta que gerou os números de cada resposta. A demo pública reproduz respostas gravadas com dados de lojas fictícias.',
    demo: 'Abrir a demo do Finance Copilot',
    release: 'Ver versão',
    screenshotAlt: 'A demo do Finance Copilot mostra a resposta sobre o mês de maior receita bruta e um gráfico com os valores do segundo semestre de 2026.',
    caption: 'Novembro liderou a receita bruta da livraria fictícia Aurora Livros no segundo semestre de 2026, com R$ 228.620,27.',
    recording: 'Gravação original',
    projects: 'Outros projetos pessoais',
    progress: 'Em andamento',
    contact: 'Contato',
  },
} satisfies Record<Locale['slug'], HomeCopy>;
