# ADR 0002 · Locale routing

**Status:** Proposed

## Context

English and Brazilian Portuguese pages need stable links. Static hosting puts automatic language selection in the browser.

## Decision

Prerender both locales with explicit URL prefixes, `/en/` and `/pt-br/`, under the deployment base. An explicit locale path always takes precedence, including deep links that differ from a saved preference.

Only the neutral root automatically chooses a language. With JavaScript enabled, use a valid saved locale first, then the first supported browser preference in browser order, then English. Match English and Portuguese language subtags to the supported site variants. Treat unavailable storage and unknown saved values like an unset preference. Replace the neutral root in browser history on automatic navigation.

Every localized page has a normal link to its counterpart. An explicit switch can save the selected locale when storage is available. With scripts disabled, the neutral root presents both language links and direct visits and switching still work. Fail the build if a case lacks a route or required content in either locale.

## Consequences

Links preserve language for sharing and remain usable without scripting. Automatic detection and preference storage are enhancements. New public cases require both translations, which can delay publication until both are ready.
