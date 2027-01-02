# Portfólio

[English](README.md) | **Português**

Portfólio pessoal de [Felipe Mori](https://github.com/fmatheusog), Senior Software Engineer.

O portfólio tem uma prévia estática local com rotas em inglês e português do Brasil. Comece pela demo do Finance Copilot ou explore os repositórios abaixo.

## Projetos

| Projeto | Desafio de engenharia |
|---|---|
| **Finance Copilot** · [Repositório](https://github.com/fmatheusog/finance-copilot/blob/main/README.pt-BR.md) · [Demo](https://fmatheusog.github.io/finance-copilot/) · [v1.0.0](https://github.com/fmatheusog/finance-copilot/releases/tag/v1.0.0) | Respostas financeiras verificáveis, isolamento entre lojas e qualidade medida. A demo pública reproduz 39 respostas gravadas em três lojas fictícias. |
| [Payments Ledger](https://github.com/fmatheusog/payments-ledger/blob/main/README.pt-BR.md) · Em andamento | Consistência, concorrência e idempotência em um ledger de partidas dobradas. |
| [Feature Flags Platform](https://github.com/fmatheusog/feature-flags-platform/blob/main/README.pt-BR.md) · Em andamento | Rollouts consistentes e avaliação de flags offline em um SDK TypeScript. |
| [Fleet Tracking](https://github.com/fmatheusog/fleet-tracking/blob/main/README.pt-BR.md) · Em andamento | Rastreamento de veículos em tempo real sob carga, incluindo eventos duplicados e fora de ordem. |

## Plano do site

A página inicial bilíngue apresenta minha experiência profissional e destaca a demo publicada do Finance Copilot. Os estudos de caso previstos abordarão o problema de cada projeto, as decisões e seus custos, os resultados medidos e o que eu faria diferente. Consulte os [requisitos e marcos](docs/requirements.md), a [arquitetura](docs/architecture.md) e os [registros de decisões](docs/adr/README.md).

## Execução local

Use Node.js 26.15.1 (veja `.nvmrc`) e pnpm 12.31.0. Na raiz de um clone limpo, instale as dependências do lockfile, gere o site e inicie a prévia de produção com um comando.

```sh
pnpm start
```

Abra [a seleção de idioma](http://localhost:4321/portfolio/), [English](http://localhost:4321/portfolio/en/) ou [Português (Brasil)](http://localhost:4321/portfolio/pt-br/).

- `pnpm dev` inicia o servidor de desenvolvimento após a instalação.
- `pnpm build` gera o site estático em `dist/`. `pnpm preview` serve um build existente em `/portfolio/`.
- `pnpm check` executa o lint, a checagem de tipos do Astro, o build e a verificação das rotas geradas. O CI também executa `pnpm audit` e verifica se há segredos no histórico do Git.

A rota inicial abre o idioma de preferência quando os scripts estão disponíveis. As páginas iniciais e os links de idioma também funcionam sem scripts. Os estudos de caso e a publicação no GitHub Pages fazem parte dos próximos marcos. A página inicial usa [capturas versionadas do Finance Copilot](src/assets/finance/README.md).

## Contato

[LinkedIn](https://www.linkedin.com/in/felipemmmori/) · [GitHub](https://github.com/fmatheusog)
