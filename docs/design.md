# Portfolio visual direction

The home introduces Felipe Mori, shows the released work and offers a contact route. A case opens with the problem and an annotated product capture, then explains the decisions and evidence. Use the same reading order at every width. Keep preliminary projects as compact repository links until their cases are ready.

## Typography and spacing

- Use Instrument Serif for the name and page titles, Instrument Sans for the body and navigation, and the system monospace stack for commands and commit references. Self-host the fonts with their license files. Use Georgia and the system sans-serif stack as fallbacks.
- Use a responsive title from 3 to 5.5 rem and a body size of 1 rem with 1.6 line height. Keep case prose to roughly 65 characters per line. Use tabular numerals for adjacent measurements.
- Use a 4 px spacing base with 8, 12, 16, 24, 32, 48 and 64 px steps. Align the first visible project, opening text and contact links to the same grid. Use thin rules for section boundaries and reserve solid fills for interactive states.

## Color

Use a paper-toned canvas in light mode and a near-black green canvas in dark mode. Product screenshots retain their own colors. Links remain underlined in prose. A focus ring is independent of hover and selected states.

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
| 768 px | Single main reading column with 24 px gutters. The intro can share a row with contact links when both translations fit. |
| 1440 px | Constrain the content grid to 1120 px. The home pairs the intro with the released case. The case pairs its prose column with an evidence index on wide screens. |

Use keyboard-visible focus, a skip link, native buttons for preference controls and plain links for routes. Keep the selected language apparent and preserve a meaningful heading structure. Use comfortable touch areas, including at the narrow layout. Respect reduced motion and forced colors. The home and case must reflow at 320 CSS pixels and remain readable at 200% zoom.

Capture the implemented home and first case at 360, 768 and 1440 px. Review real content in both themes and languages, keyboard order and screen-reader landmarks. Each product figure needs a caption that identifies the signal being shown and supplies the source where the measurement depends on it.
