# Portfolio repository guide

Start with the [requirements and milestones](docs/requirements.md), [architecture](docs/architecture.md) and [decision records](docs/adr/README.md).

- Keep code, comments, commits and technical documents in English. Update both READMEs and both site locales together.
- Use small Conventional Commits and focused PRs. Keep PRs near 400 changed lines where practical, excluding lockfiles and generated files. Document what to review, how to verify it and the trade-offs.
- Keep the site free to host on public GitHub Pages. Use fictional data and keep secrets out of the repository. Do not add paid services, analytics or a backend.
- Use Felipe Mori's GitHub profile as the only source for professional claims. Keep personal projects distinct from professional experience. Link measured claims to versioned project evidence and use screenshots from actual runs.
- Establish visual direction and shared tokens before implementing the first screen. Review screen changes in both themes at 360, 768 and 1440 CSS pixels using real captures.
- In relevant files, explain their purpose and the reasoning behind functions, components, tests and non-obvious rules. Explain workflow steps in place and update comments when behavior changes.
- Record consequential decisions in an ADR. Keep proposals in Proposed status until review resolves findings. Use an independent reviewer, add QA for features, and include design review for screen changes.
- Run the available checks before review and record the results. Keep existing tests and gates in force. Once the build is in place, the READMEs must document the commands to start, build and verify the site.
