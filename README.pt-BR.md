# Portfólio

[English](README.md) | **Português**

Portfólio pessoal de [Felipe Mori](https://github.com/fmatheusog), Senior Software Engineer.

Abra o [portfólio público](https://fmatheusog.github.io/portfolio/) em [inglês](https://fmatheusog.github.io/portfolio/en/) ou [português do Brasil](https://fmatheusog.github.io/portfolio/pt-br/). O estudo de caso do Finance Copilot está em [inglês](https://fmatheusog.github.io/portfolio/en/projects/finance-copilot/) e [português do Brasil](https://fmatheusog.github.io/portfolio/pt-br/projects/finance-copilot/).

## Projetos

| Projeto | Desafio de engenharia |
|---|---|
| **Finance Copilot** · [Repositório](https://github.com/fmatheusog/finance-copilot/blob/main/README.pt-BR.md) · [Demo](https://fmatheusog.github.io/finance-copilot/) · [v1.0.0](https://github.com/fmatheusog/finance-copilot/releases/tag/v1.0.0) | Respostas financeiras verificáveis, isolamento entre lojas e qualidade medida. A demo pública reproduz 39 respostas gravadas em três lojas fictícias. |
| [Payments Ledger](https://github.com/fmatheusog/payments-ledger/blob/main/README.pt-BR.md) · Em andamento | Consistência, concorrência e idempotência em um ledger de partidas dobradas. |
| [Feature Flags Platform](https://github.com/fmatheusog/feature-flags-platform/blob/main/README.pt-BR.md) · Em andamento | Rollouts consistentes e avaliação de flags offline em um SDK TypeScript. |
| [Fleet Tracking](https://github.com/fmatheusog/fleet-tracking/blob/main/README.pt-BR.md) · Em andamento | Rastreamento de veículos em tempo real sob carga, incluindo eventos duplicados e fora de ordem. |

## Plano do site

A página inicial bilíngue apresenta minha experiência profissional e leva ao estudo de caso do Finance Copilot. O caso explica como as respostas se ligam ao SQL, o que a avaliação de lançamento mediu e o que eu mudaria. Consulte os [requisitos e marcos](docs/requirements.md), a [arquitetura](docs/architecture.md) e os [registros de decisões](docs/adr/README.md).

## Execução local

Use Node.js 26.15.1 (veja `.nvmrc`) e pnpm 12.31.0. Na raiz de um clone limpo, instale as dependências do lockfile, gere o site e inicie a prévia de produção com um comando.

```sh
pnpm start
```

Abra [a seleção de idioma](http://localhost:4321/portfolio/), [English](http://localhost:4321/portfolio/en/) ou [Português (Brasil)](http://localhost:4321/portfolio/pt-br/).

- `pnpm dev` inicia o servidor de desenvolvimento após a instalação.
- `pnpm build` gera o site estático em `dist/`. `pnpm preview` serve um build existente em `/portfolio/`.
- `pnpm check` executa o lint, a checagem de tipos do Astro, o build e a verificação das rotas geradas. A CI executa os testes com Chromium e axe, audita as dependências e procura segredos no histórico do Git. O GitHub Pages publica o build verificado da `main`.

A rota inicial abre o idioma de preferência quando os scripts estão disponíveis. As páginas iniciais e as páginas do caso em [inglês](http://localhost:4321/portfolio/en/projects/finance-copilot/) e [português](http://localhost:4321/portfolio/pt-br/projects/finance-copilot/) funcionam sem scripts. Elas usam [capturas versionadas do Finance Copilot](src/assets/finance/README.md).

## Contato

[LinkedIn](https://www.linkedin.com/in/felipemmmori/) · [GitHub](https://github.com/fmatheusog)
