# Portfolio requirements

Recruiters need to identify Felipe Mori, the work he does and a project worth opening in 30 seconds. Technical leaders need each case to explain an engineering decision and trace its outcome to a reproducible source. The repository, decisions and review history should also support interview preparation.

## Acceptance criteria

| ID | Requirement | Acceptance |
|---|---|---|
| R1 | Bilingual home | English and Brazilian Portuguese homes introduce Felipe Mori, show available project work and provide contact links. Every professional claim comes from the [GitHub profile](https://github.com/fmatheusog). Personal project work is labeled as such. |
| R2 | Case studies | Each released case in both locales covers the problem, decisions, trade-offs, measured results with scope and sources, limitations and what to change next. Include the repository and the demo when published. A project awaiting evidence can appear as a repository link without a case route. |
| R3 | Locale choice | Locale routes are directly shareable. The language switch links to the equivalent page. The root selects a saved preference, then a supported browser preference, then English. Core content and language selection work with JavaScript disabled. CI rejects mismatched locale routes or missing required content. |
| R4 | Hosting | The public static build is deployed through GitHub Actions at `/portfolio/` for R$ 0. Direct visits to localized routes, navigation and assets resolve under the deployment base. |
| R5 | Design and accessibility | Establish direction and tokens before building the first screen. Both locales and themes meet WCAG 2.2 AA. Check keyboard navigation, visible focus, contrast, screen-reader landmarks and reflow. Run automated accessibility checks and inspect real captures at 360, 768 and 1440 CSS pixels. [WCAG 2.2](https://www.w3.org/TR/WCAG22/). |
| R6 | Reproducibility | One documented command installs the locked dependencies and starts the site from a clean clone. CI runs lint, type checks, static build, locale parity, route and link checks, critical browser flows, accessibility, and dependency and secret checks. Both READMEs document the published site, real screenshots, key decisions, limitations and how to run it. |

## Milestones and proposed issues

Publication of each case requires a verified project release, a live demo and versioned evidence supporting the claims in both languages.

| Milestone | Issue | Acceptance |
|---|---|---|
| Foundation and Finance | Define visual direction and tokens | Review typography, colors in both themes, spacing, layout, focus and responsive behavior before the first screen. |
| Foundation and Finance | Set up static build and CI | A clean checkout builds and runs the required checks. Preview serves the output under `/portfolio/`. |
| Foundation and Finance | Build EN and PT-BR homes | Both homes share the layout and link to the available work. Root detection, direct visits and no-script switching pass browser checks. |
| Foundation and Finance | Publish the Finance case in both locales | Each translation has the same claims, scope and links to the versioned evidence. Demo and release links are verified. |
| Foundation and Finance | Publish and verify the Pages preview | Open the deployed root, both homes, both Finance routes and their assets under `/portfolio/`. |
| Remaining case studies | Publish Payments Ledger case in both locales | Source recorded evidence for concurrency, idempotency and the zero-sum invariant. |
| Remaining case studies | Publish Feature Flags Platform case in both locales | Source recorded evidence that the SDK evaluates while the platform is unavailable and that rollout assignment is consistent. |
| Remaining case studies | Publish Fleet Tracking case in both locales | Source measured load results and verify evidence for duplicate and out-of-order event handling. |
| Finalization | Review content with a recruiter and an architect | Recruiter can identify the role and find relevant work in 30 seconds. Architect can trace one major decision and its evidence in every case. Resolve findings before release. |
| Finalization | Complete QA and release v1.0.0 | Verify all four cases, both locales and themes, published deep links and WCAG 2.2 AA checks. Test the startup command from a clean clone, add real screenshots and key decisions to both READMEs and tag the release after CI passes on main. |
