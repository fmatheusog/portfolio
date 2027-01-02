# Portfolio research

## Hosting

The deployment target is the public GitHub Pages project site at `https://fmatheusog.github.io/portfolio/`. GitHub Pages supports public repositories on GitHub Free, hosts static files, and accepts a deployment artifact from GitHub Actions. The hosting choice requires neither a purchased domain nor a running server. Pages documents a 1 GB published site limit and a soft 100 GB monthly bandwidth limit. Keep visual assets reduced and link to external demos instead of bundling their data. [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits), [publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

Standard GitHub-hosted Linux jobs for this public repository do not consume the paid compute allowance. Keep the Pages artifact within the documented storage and retention limits. [GitHub Actions billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions)

## Build options

| Option | How it would work | Maintenance cost |
|---|---|---|
| Plain HTML + Vite multi-page build | Use HTML entry points for the root, localized homes and cases. Vite builds those entries and handles the public base for bundled asset references. | Fewer framework conventions. Adding a case means adding the two page entries and either duplicating layout and locale metadata or introducing build-time templates and content checks. [Vite build guide](https://vite.dev/guide/build). |
| Astro + TypeScript static build | Generate both locale routes from shared layouts, templates and a typed content registry. Deploy prerendered HTML and use the configured base when making internal URLs. | Adds Astro conventions and upgrades. Layouts and paired route generation stay shared as the case count grows. [Astro routing](https://docs.astro.build/en/guides/routing/), [Astro on GitHub Pages](https://docs.astro.build/en/guides/deploy/github/). |

The first release needs two localized homes and eight localized case pages. Astro is the proposal because those pages can share navigation, route generation and case structure without maintaining a separate templating pipeline. [ADR 0001](adr/0001-static-build.md).

## Finance Copilot evidence

Finance Copilot has a [v1.0.0 release](https://github.com/fmatheusog/finance-copilot/releases/tag/v1.0.0) and a [public demo](https://fmatheusog.github.io/finance-copilot/) that replays approved recordings from a real model run using fictional store data.

| Result | Scope and source |
|---|---|
| 89/90 answerable questions passed and 30/30 out-of-catalog and adversarial questions passed | Automated results across three live release runs. The weakest answerable run was 29/30. The release review found wording issues the scorer accepted. [Release results](https://github.com/fmatheusog/finance-copilot/blob/4f2d3ac239c4517a193abfaa30a4128ef44dd8a8/README.md#results) · [Run reports](https://github.com/fmatheusog/finance-copilot/tree/4f2d3ac239c4517a193abfaa30a4128ef44dd8a8/packages/evals/reports/cdc2020c0b6d) · [Evaluation notes](https://github.com/fmatheusog/finance-copilot/blob/4f2d3ac239c4517a193abfaa30a4128ef44dd8a8/docs/evaluation.md) |
| 39 recorded answers | Public demo recordings from the first release run, across three fictional stores, in English and Portuguese. [Release README](https://github.com/fmatheusog/finance-copilot/blob/4f2d3ac239c4517a193abfaa30a4128ef44dd8a8/README.md). |
| 28.5 ms highest p95 among benchmarked catalog queries | Single-query benchmark on 129,320 orders. Full answer latency includes model response time and was outside this measurement. [Benchmark methods and results](https://github.com/fmatheusog/finance-copilot/blob/4f2d3ac239c4517a193abfaa30a4128ef44dd8a8/docs/performance.md). |
| 26 seconds to start from a clean clone | New database volume with cached Docker layers. [Release README](https://github.com/fmatheusog/finance-copilot/blob/4f2d3ac239c4517a193abfaa30a4128ef44dd8a8/README.md). |
