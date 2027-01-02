# Portfolio visual direction

The home opens with Felipe Mori's name, the role supported by the pinned profile and a link labeled with the first released case. At narrow widths, place that link before secondary repositories and contact. A case opens with the problem and a product capture, then explains the decisions and evidence. Keep preliminary projects as compact repository links until their cases are ready.

## Typography and spacing

- Use Instrument Serif for the name and page titles, Instrument Sans for the body and navigation, and the system monospace stack for commands and commit references. Self-host the fonts with their license files. Use Georgia and the system sans-serif stack as fallbacks.
- Use a responsive title from 2.5 to 5.5 rem and a body size of 1 rem with 1.6 line height. Check the lower end with Brazilian Portuguese titles and the Georgia fallback. Keep case prose to roughly 65 characters per line. Use tabular numerals for adjacent measurements.
- Use a 4 px spacing base with 8, 12, 16, 24, 32, 48 and 64 px steps. Align the first visible project, opening text and contact links to the same grid. Use thin rules for section boundaries and reserve solid fills for interactive states.

## Color

Use a paper-toned canvas in light mode and a near-black green canvas in dark mode. Product screenshots retain their own colors. Links remain underlined in prose. A focus ring is independent of hover and selected states.

CSS honors the system color preference and defaults to light. Show the manual theme button after its handler is ready. If storage fails, the selected theme still applies to the open page. Pair filled controls with the theme's text token on its surface, and draw focus on the adjacent canvas with an offset so the ring stays distinct.

| Token | Light | Dark | Use |
|---|---|---|---|
| Canvas | `#F6F4EF` | `#171B19` | Page background |
| Surface | `#FFFDF8` | `#202622` | Screenshot captions and grouped controls |
| Text | `#20231F` | `#F4F2E8` | Titles and body |
| Muted text | `#52584D` | `#B9C4B8` | Captions and supporting labels |
| Link | `#2B5240` | `#B2DC9B` | Links and accent text |
| Control border | `#69765F` | `#82937E` | Interactive boundaries |
| Focus | `#1F5A79` | `#87CDF4` | Outline with an offset |

The WCAG contrast calculation gives at least 6.68:1 for text and 4.38:1 for interactive boundaries across both canvases and surfaces. Confirm contrast again after implementing states, overlays and responsive typography. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

## Layout and verification

| Viewport | Home and case layout |
|---|---|
| 360 px | Single column with 16 px gutters. Navigation wraps. Captions and evidence links follow each figure in the reading flow. |
| 768 px | Single main reading column with 24 px gutters. Let contact links wrap below the intro. |
| 1440 px | Constrain the content grid to 1120 px. The home pairs the intro with the released case. The case pairs its prose column with an evidence index on wide screens. |

Use keyboard-visible focus, a skip link, native buttons for preference controls and plain links for routes. Keep the selected language apparent and preserve a meaningful heading structure. Navigation and preference controls have targets of at least 24 × 24 CSS pixels. Respect reduced motion and forced colors. The home and case must reflow at 320 CSS pixels and remain readable at 200% zoom.

Capture the implemented home and first case at 360, 768 and 1440 px in both themes and locales. Review keyboard order, screen-reader landmarks and the no-script experience. In the recruiter review, check whether a first-time reader in each locale can identify the role and find a relevant project within 30 seconds.

For each product figure, record the project version and the case or replay identifier. Capture fictional data and place the explanation and measurement scope in adjacent HTML so both stay readable on narrow screens. Link aggregate results to the versioned reports.
