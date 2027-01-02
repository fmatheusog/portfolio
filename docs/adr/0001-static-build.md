# ADR 0001 · Static build and hosting

**Status:** Accepted

## Context

The site needs localized homes and four project case studies with shared layouts, linked evidence and public hosting at R$ 0. GitHub Pages will serve the project at a known subpath.

## Decision

Use Astro with TypeScript to prerender HTML at build time. Set the production site to `https://fmatheusog.github.io` and the base to `/portfolio/`. Use standard GitHub-hosted Linux runners in the public repository for checks and deployment of the static Pages artifact. Keep content, navigation and case evidence in the artifact and use browser code only for progressive enhancements. [Build options and hosting research](../research.md)

## Consequences

Shared layouts and route generation keep the build logic smaller as cases are added. The project takes on Astro conventions and tooling maintenance. Plain HTML with a Vite multi-page build was viable and has a simpler starting setup, but sharing templates and validating bilingual cases would add a separate build step or duplicate work per route. Production preview and CI must confirm that the base works for deep links and assets.
