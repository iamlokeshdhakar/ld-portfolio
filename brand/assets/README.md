# Brand assets

## Marks

| Asset | Origin and use |
| --- | --- |
| [Portfolio icon · 512 px](marks/portfolio-icon-512.png) / [180 px](marks/portfolio-icon-180.png) | Existing repository artwork copied byte for byte from `app/icon.png` and `app/apple-icon.png`. Use for avatars and small square identities. |
| [Favicon](marks/portfolio-favicon.ico) | Existing multi-size site icon, copied from `app/favicon.ico`. |
| [Paper wordmark SVG](marks/ld-on-light.svg) / [transparent PNG](marks/ld-on-light.png) | The header's Manrope 800 `ld.` with `-0.11em` spacing, rebuilt as outlines for placement on light backgrounds. |
| [Inverse wordmark SVG](marks/ld-on-dark.svg) / [transparent PNG](marks/ld-on-dark.png) | Outlined rendition using the inverse header's white letters and periwinkle dot. |

The square avatar and the header wordmark have separate roles. Use the original square icon for the profile image and the transparent wordmark when the canvas already supplies the background. Preserve the mark’s proportions and the dot. The transparent PNG variants are 512 px wide.

## Graphics

- [Circled arrow](graphics/arrow-up-right.svg) and [spark](graphics/spark.svg) are scalable adaptations of the portfolio's `↗` and `✳` typographic motifs. For a dark arrow, replace the ink stroke with Paper as needed.
- [Blue reveal background](graphics/blue-reveal-1920x1080.png) translates the portfolio CSS gradient into a full bleed 16:9 asset. For other aspect ratios, use the same [CSS background recipe](brand.css) on the target canvas.
- [Brand styles](brand.css) expose the palette as CSS custom properties and register local font faces. The source share card is defined in [opengraph-image.jsx](../../app/opengraph-image.jsx).

## Fonts

| Family | Offline files | Desktop source |
| --- | --- | --- |
| Manrope | Latin WOFF2 at 400, 700, and 800. [OFL license](fonts/manrope/LICENSE) | [Manrope on Google Fonts](https://fonts.google.com/specimen/Manrope) |
| DM Sans | Latin WOFF2 at 400, 500, 600, and 700. [OFL license](fonts/dm-sans/LICENSE) | [DM Sans on Google Fonts](https://fonts.google.com/specimen/DM+Sans) |
| Georgia | Uses the system copy when present | Use Georgia Italic for Field Notes emphasis. If Georgia is unavailable, use a system serif italic for drafts. |

The included Fontsource WOFF2 files are ready for the offline HTML templates. For desktop editors, install the original downloadable desktop fonts and choose the weights named in the design system. For apps with a shared font library, select the same family and weight there. Each bundled family retains its original SIL Open Font License.

