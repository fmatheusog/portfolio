# Portfolio architecture

## Build and delivery

One Astro and TypeScript project builds static HTML, CSS, assets and small client scripts. A GitHub Actions workflow verifies the build for pull requests and deploys the verified artifact from main to public GitHub Pages. The origin is `https://fmatheusog.github.io` and the known base is `/portfolio/`. Local production preview uses that same base. The deployed site has no backend, database or runtime dependency on the demo projects. [Static build decision](adr/0001-static-build.md).

## Routes

| Public path | Purpose |
|---|---|
| `/portfolio/` | Locale entry with ordinary EN and PT-BR links and optional detection. |
| `/portfolio/en/` and `/portfolio/pt-br/` | Localized home, project index, verified professional background and contact. |
| `/portfolio/{locale}/projects/{slug}/` | Case-study page. The project identifier stays the same across locales. |

Generate the localized routes from a shared typed registry and a common page layout. Build all internal navigation, alternate locale URLs and asset references with the configured base. Set the document language per locale, with canonical and alternate metadata for localized routes. A direct visit to an explicit locale always renders that language. [Locale decision](adr/0002-locale-routing.md).

## Content and evidence

Use typed site copy and a case registry keyed by project slug. Shared project data holds repository, release, demo and versioned source URLs and evidence values. Both locale entries translate the narrative and describe the same methodology and limitations. Build checks validate the required case fields, evidence references and locale pairs before emitting routes. Keep case content and assets in the repository so a previous revision can be rebuilt without fetching content from another project. Editorial review checks whether each source supports the claim. [Evidence decision](adr/0003-evidence-and-profile.md).

## Styling and browser behavior

A shared layout owns navigation, metadata and common page landmarks. Use CSS tokens for shared typography, spacing, colors and both themes. Semantic HTML drives reading and navigation, including the locale switch. Optional client code handles root locale detection, saving an explicit language choice and theme preference. The HTML must remain readable with scripts blocked or browser storage unavailable.

The [visual direction](design.md) defines the palette, typography, responsive layout and capture criteria.

## Verification

- Check the generated route pairs, document languages, alternate links and assets under the deployment base.
- Exercise deep links, same-page language switching, root preference order, storage failures and navigation without JavaScript in a browser against the built artifact.
- Check both themes and languages with automated accessibility tests and manual keyboard, screen-reader and responsive review. Smoke-test the deployed Pages artifact after publishing.
