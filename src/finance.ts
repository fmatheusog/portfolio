// Keep released evidence and its two narratives together for static case generation.
import type { Locale } from './locales';
import financeEn from './assets/finance/demo-answer-en.png';
import financePt from './assets/finance/demo-answer-pt.png';

const repository = 'https://github.com/fmatheusog/finance-copilot';
const revision = '4f2d3ac239c4517a193abfaa30a4128ef44dd8a8';
const docs = `${repository}/blob/${revision}/docs`;
const recordingBase = `${repository}/blob/1ac716af86d7c83e85cbee942421017bbf2dddc8/packages/evals/demo/answers`;

export const finance = {
  name: 'Finance Copilot',
  version: 'v1.0.0',
  repository,
  demo: 'https://fmatheusog.github.io/finance-copilot/',
  release: `${repository}/releases/tag/v1.0.0`,
  evidence: {
    catalog: `${docs}/adr/0004-metric-catalog.md`,
    references: `${docs}/adr/0010-number-references.md`,
    session: `${docs}/adr/0009-store-session.md`,
    isolation: `${repository}/blob/${revision}/packages/metrics/src/isolation.db.test.ts`,
    reports: `${repository}/tree/${revision}/packages/evals/reports/cdc2020c0b6d`,
    benchmark: `${docs}/performance.md`,
    evaluation: `${docs}/evaluation.md#what-reading-the-answers-found`,
  },
  captures: {
    en: {
      image: financeEn,
      alt: 'The Finance Copilot demo shows the May 2026 gross revenue answer next to the SQL query behind the highlighted total.',
      caption: 'May 2026 gross revenue was R$ 168,486.58 for Aurora Livros, a fictional bookstore.',
      url: `${recordingBase}/aurora-revenue-may.json`,
    },
    'pt-br': {
      image: financePt,
      alt: 'A demo do Finance Copilot mostra a resposta sobre o mês de maior receita bruta e um gráfico com os valores do segundo semestre de 2026.',
      caption: 'Novembro liderou a receita bruta da livraria fictícia Aurora Livros no segundo semestre de 2026, com R$ 228.620,27.',
      url: `${recordingBase}/aurora-best-month.json`,
    },
  },
  measures: { answerable: '89/90', other: '30/30', worstP95: 28.5, orders: 129320, recordings: 39 },
};

type Copy = {
  home: string;
  link: string;
  problem: string;
  decisionsTitle: string;
  decisions: Record<'catalog' | 'references' | 'isolation', { title: string; explanation: string }>;
  results: string;
  measures: { answerable: string; other: string; worstP95: string };
  evaluationScope: string;
  benchmarkScope: string;
  nextTitle: string;
  next: string;
  demoScope: string;
  evidence: Record<keyof typeof finance.evidence, string>;
  sources: string;
};

// A required locale pair and a shared set of measure and source keys keep the claims in sync.
export const financeCopy = {
  en: {
    home: 'Back to portfolio',
    link: 'Read the case study',
    problem: 'A store team wants quick answers about revenue and payments. A plausible total is hard to trust if the team cannot see which period, filters and calculation produced it.',
    decisionsTitle: 'From question to query',
    decisions: {
      catalog: { title: 'Constrain the model to a metric catalog', explanation: 'The model selects a metric, period and filters. The application builds parameterized SQL using the catalog’s definitions. Questions outside the catalog are declined, even when the underlying data exists.' },
      references: { title: 'Link each number to its query', explanation: 'The model writes references such as [[r1.total]]. The application resolves them into localized values that open the query behind the number. If the model still uses an invalid reference after a correction, the interface shows the query data alone.' },
      isolation: { title: 'Set the store on the server', explanation: 'The API binds the selected store to the session and sets it for each database transaction. PostgreSQL row-level security protects the data if a query omits the store filter. Tests connect as the real query role. Store selection simulates sign-in for the fictional data.' },
    },
    results: 'Measured results',
    measures: { answerable: 'answerable checks passed', other: 'out-of-catalog or adversarial checks passed', worstP95: 'highest p95 across individual queries measured' },
    evaluationScope: 'The release repeated the same 40 questions across three live runs. The scores reflect automatic checks for tool calls, number references, outcomes and language.',
    benchmarkScope: 'The benchmark dataset held {orders} orders across three stores. Each query read one store over two years, with 200 sequential repetitions after 20 warmups at commit dd3099c. Full answer latency and concurrent load were outside the measurement.',
    nextTitle: 'What I would change',
    next: 'Reading the answers caught errors the scorer accepted. One answer described revenue as sales volume, and another blurred a percentage and a count. I would add evaluation cases that distinguish those units, and have the UI render the comparison sentence from typed results.',
    demoScope: 'The public demo runs on recordings alone. It replays {recordings} approved answers from the first live run across three fictional stores.',
    evidence: { catalog: 'Metric catalog decision', references: 'Number reference decision', session: 'Store session decision', isolation: 'Database isolation tests', reports: 'Three live evaluation reports', benchmark: 'Query benchmark and method', evaluation: 'Wording errors found in review' },
    sources: 'Source evidence',
  },
  'pt-br': {
    home: 'Voltar ao portfólio',
    link: 'Ler o estudo de caso',
    problem: 'A equipe de uma loja quer respostas rápidas sobre receita e pagamentos. É difícil confiar em um total plausível sem saber qual período, quais filtros e qual cálculo o produziram.',
    decisionsTitle: 'Da pergunta à consulta',
    decisions: {
      catalog: { title: 'Limitar o modelo ao catálogo de métricas', explanation: 'O modelo seleciona a métrica, o período e os filtros. A aplicação monta o SQL parametrizado com as definições do catálogo. Perguntas fora do catálogo são recusadas, mesmo quando os dados existem.' },
      references: { title: 'Vincular cada número à sua consulta', explanation: 'O modelo escreve referências como [[r1.total]]. A aplicação as substitui por valores localizados que abrem a consulta de origem. Se o modelo ainda usar uma referência inválida depois de uma tentativa de correção, a interface exibe apenas os dados da consulta.' },
      isolation: { title: 'Definir a loja no servidor', explanation: 'A API vincula a loja escolhida à sessão e a define em cada transação do banco. As políticas de segurança em nível de linha do PostgreSQL protegem os dados se uma consulta omitir o filtro de loja. Os testes usam o mesmo papel de consulta da aplicação. A seleção de loja simula o login com dados fictícios.' },
    },
    results: 'Resultados medidos',
    measures: { answerable: 'verificações de perguntas respondíveis aprovadas', other: 'verificações de perguntas fora do catálogo ou adversariais aprovadas', worstP95: 'maior p95 entre as consultas individuais medidas' },
    evaluationScope: 'As três rodadas com o modelo repetiram as mesmas 40 perguntas. Os resultados refletem verificações automáticas de chamadas de ferramentas, referências numéricas, desfecho e idioma.',
    benchmarkScope: 'O dataset do benchmark tinha {orders} pedidos em três lojas. Cada consulta leu dados de uma loja ao longo de dois anos, com 200 repetições sequenciais após 20 para aquecimento no commit dd3099c. A latência da resposta completa e a carga simultânea ficaram fora da medição.',
    nextTitle: 'O que eu mudaria',
    next: 'A leitura das respostas encontrou erros aceitos pelo avaliador. Uma resposta chamou receita de volume de vendas, e outra misturou percentual e contagem. Eu adicionaria casos de avaliação que distingam essas unidades e faria a interface montar a frase da comparação com base nos resultados tipados.',
    demoScope: 'A demo pública funciona com gravações. Ela reproduz {recordings} respostas aprovadas na primeira rodada entre três lojas fictícias.',
    evidence: { catalog: 'Decisão sobre o catálogo de métricas', references: 'Decisão sobre referências numéricas', session: 'Decisão sobre a sessão da loja', isolation: 'Testes de isolamento no banco', reports: 'Relatórios das três rodadas', benchmark: 'Benchmark de consultas e metodologia', evaluation: 'Erros de redação encontrados na revisão' },
    sources: 'Fontes e evidências',
  },
} satisfies Record<Locale['slug'], Copy>;
