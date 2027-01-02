# Portfolio

**English** | [Português](README.pt-BR.md)

Personal portfolio of [Felipe Mori](https://github.com/fmatheusog), Senior Software Engineer.

Open the [public portfolio](https://fmatheusog.github.io/portfolio/) in [English](https://fmatheusog.github.io/portfolio/en/) or [Brazilian Portuguese](https://fmatheusog.github.io/portfolio/pt-br/). The Finance Copilot case study is available in [English](https://fmatheusog.github.io/portfolio/en/projects/finance-copilot/) and [Brazilian Portuguese](https://fmatheusog.github.io/portfolio/pt-br/projects/finance-copilot/).

## Projects

| Project | Engineering challenge |
|---|---|
| **Finance Copilot** · [Repository](https://github.com/fmatheusog/finance-copilot) · [Demo](https://fmatheusog.github.io/finance-copilot/) · [v1.0.0](https://github.com/fmatheusog/finance-copilot/releases/tag/v1.0.0) | Verifiable financial answers, store isolation and measured answer quality. The public demo replays 39 recorded answers across three fictional stores. |
| [Payments Ledger](https://github.com/fmatheusog/payments-ledger) · In progress | Consistency, concurrency and idempotency in a double-entry ledger. |
| [Feature Flags Platform](https://github.com/fmatheusog/feature-flags-platform) · In progress | Consistent rollouts and offline flag evaluation in a TypeScript SDK. |
| [Fleet Tracking](https://github.com/fmatheusog/fleet-tracking) · In progress | Real-time vehicle tracking under load, including duplicate and out-of-order events. |

## Site plan

The bilingual home introduces my professional background and leads to the Finance Copilot case study. The case explains how answers link to SQL, what the release evaluation measured and what I would change. See the [requirements and milestones](docs/requirements.md), [architecture](docs/architecture.md) and [decision records](docs/adr/README.md).

## Run locally

Use Node.js 26.15.1 (see `.nvmrc`) and pnpm 12.31.0. From the root of a clean clone, install the locked dependencies, build and start the production preview with one command.

```sh
pnpm start
```

Open [the locale chooser](http://localhost:4321/portfolio/), [English](http://localhost:4321/portfolio/en/) or [Português (Brasil)](http://localhost:4321/portfolio/pt-br/).

- `pnpm dev` starts the development server after installation.
- `pnpm build` writes the static site to `dist/`. `pnpm preview` serves an existing build under `/portfolio/`.
- `pnpm check` runs lint, Astro type checks, the build and assertions on the emitted routes. CI runs the Chromium and axe checks, audits dependencies and scans Git history for secrets. GitHub Pages publishes the verified build from `main`.

The root opens the preferred language when scripts are available. Both localized homes and the [English](http://localhost:4321/portfolio/en/projects/finance-copilot/) and [Portuguese](http://localhost:4321/portfolio/pt-br/projects/finance-copilot/) case pages work without scripts. They use [versioned Finance Copilot captures](src/assets/finance/README.md).

## Contact

[LinkedIn](https://www.linkedin.com/in/felipemmmori/) · [GitHub](https://github.com/fmatheusog)
