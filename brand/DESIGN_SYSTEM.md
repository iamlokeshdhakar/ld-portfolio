# Lokesh Dhakar · Personal brand design system

**Version 1.0 · 8 December 2026**

Start with a warm paper canvas, one oversized headline, and a cobalt period. Use the dark chapters when the story calls for a distinct beat, and use project color when the work itself is the subject. This is the visual language of the Lokesh Dhakar portfolio, carried into social graphics, thumbnails, and video.

| Use this | For |
| --- | --- |
| [Brand tokens](tokens.json) | Exact sampled values and named media defaults for design and AI tools |
| [Asset library](assets/README.md) | Portfolio icons, outlined wordmarks, symbols, and fonts |
| [Template gallery](templates/index.html) | Editable text examples for eight media frames |
| [Format and export guide](guidelines/FORMATS.md) | Canvas sizes, crops, carousel sequence, and video settings |
| [AI production brief](guidelines/AI_BRIEF.md) | A prompt and review checklist for generating within the system |

**Portfolio** identifies values and methods found in the site source. **Media adaptation** identifies reusable decisions introduced by this kit. Template layouts, sizing, safe areas, export settings, and editor timings are media adaptations. The live URL could not resolve in the review environment. The audit uses the portfolio checkout at commit `757f705` as its baseline. [Portfolio](https://lokeshdhakar.in)

## Identity and hierarchy

**Portfolio.** The opening pairs an extremely large, tightly tracked “Lokesh.” with a small role line and quiet corner metadata. The page moves from warm paper to a circular blue reveal, to a staggered grid of colorful project illustrations, then through charcoal and lilac editorial sections. Headings such as “Good ideas. / Made real.” and “Learning by / building.” use a deliberate line break and a lighter second phrase. Section numbers, thin rules, `/` separators, `×`, and `↗` organize the page. A small rotated “IDEAS INTO ACTION” stamp and an oversized `✳` add an occasional human touch. The result is editorial and curious, with short statements and specific evidence from the work. [Hero](../app/portfolio-hero.jsx) · [Sections](../app/portfolio-sections.jsx)

**Media adaptation.** Build each composition in this reading order: topic label if useful, one decisive headline, one image or piece of proof, then a source or next action. Use the small `ld.` signature once on a standalone graphic or on the opening and closing of a series. Carry the same alignment, footer position, and page numbering through a carousel. Use first person for lessons from your own work and make the proof concrete before adding a call to action.

## Color and surfaces

All values in the following table come from the portfolio. The role column defines how this kit reuses them.

| Token | Value | Site origin and media role |
| --- | --- | --- |
| Paper | `#F2EEE7` | Root background and inverse foreground. Default post and reading canvas. |
| Ink | `#22221F` | Root foreground. Headlines and readable text on light surfaces. |
| Body secondary | `#5E5D58` | About and project body copy. Use for secondary text on Paper or Work Stone. |
| Muted | `#77746E` | Root muted and hero metadata. Reserve for large, secondary, or decorative use. |
| Cobalt | `#243DCC` | Root blue. Use for a useful annotation, action, or small color accent. |
| Hero dot / light mark dot | `#3148D5` / `#3952DD` | Hero punctuation / paper-header wordmark. Preserve their individual roles. |
| Work stone | `#E8E6E0` | Selected Work surface. Use for project recap or proof. |
| Charcoal | `#20201F` | Experience and contact surface. Use with Paper for inverse chapters and overlays. |
| Dark secondary | `#C8C3BC` | Experience detail. Use for secondary copy on Charcoal. |
| Periwinkle / white | `#C4CAFF` / `#FFFFFF` | Inverse header dot and letters. Periwinkle also works for sparse dark chapter accents. |
| Notes navy / lilac / ink | `#252845` / `#DADBF1` / `#20213A` | Field Notes chapter surface, preview surface, and text on lilac. |
| Notes pale accent | `#BCBFE7` | Field Notes hero emphasis. Use on Notes Navy. |
| OG dot / subtext | `#BFC5FF` / `#D0D1E8` | Accents of the first social card, which used Notes Navy. The current card follows the Paper scene. |
| Paper rule / stone rule / dark rule | `#C9C4BC` / `#C5C3BD` / `#555550` | Section dividers. Keep text separate from the rule and use a stronger stroke if it must communicate meaning. |

### Pick one scene

| Scene | Surface, foreground, accent | Apply to |
| --- | --- | --- |
| **Paper** | Paper, Ink, Hero Dot | Default post, announcement, or carousel cover |
| **Work** | Work Stone, Ink, Cobalt | Screenshots, evidence, case study walkthroughs |
| **Dark chapter** | Charcoal, Paper, Periwinkle | Chapter transitions, conclusions, caption panels |
| **Field Notes** | Notes Navy / Paper / Notes Pale, or Notes Lilac / Notes Ink / Cobalt | Essay, research, and reflection series |
| **Blue reveal** | Layered blue and rose gradient, `#F4F0E9` headline | A major reveal or chapter beat |

The site’s project illustrations sit on lilac `#B9B5EC`, blue `#2D45BB`, peach `#FFAB95`, lime `#C8DB9B`, sand `#E9CB87`, or rose `#C58FA6`. These describe the work, so choose one associated color inside the project panel. The site's general project artwork foreground is `#1E2030` with white on project blue. Individual illustrations can override that foreground. The primary brand canvas can stay Paper, Work Stone, or Charcoal.

The blue reveal is three layers, ordered front to back: rose `#DBACB2` at `12% 100%` fading at `34%`, blue `#3855E5` at `78% 78%` fading at `49%`, and a `132deg` linear base through `#18276B 3%`, `#243BD0 52%`, and `#29365E 100%`. The web overlay adds a soft radial wash at 16% layer opacity. Use the full [background recipe](assets/brand.css) for fidelity. Place the title over the darker center or upper area. Use an opaque panel behind small type over a busy gradient or footage.

**Media adaptation.** Paper plus Ink gives about 13.8:1 contrast, Paper plus Body Secondary about 5.7:1, and Paper plus legacy Muted about 4.0:1. Use Body Secondary for small supporting copy. Aim for 4.5:1 for normal text and 3:1 for large text, and check against the actual frame where the text lands. Color works alongside words, numbering, or shape for diagrams and data. [W3C contrast guidance](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)

## Type and voice

| Role | Portfolio | Media adaptation |
| --- | --- | --- |
| Signature | Manrope 800, `-0.11em`, line height 1 for `ld.` | Use the supplied outlines and preserve the colored dot. |
| Hero | Manrope 800, `-0.105em`, line height 0.85 for the opening name | Reserve this extreme treatment for the name. For content hooks, start at Manrope 800, `-0.065em`, line height 0.95. |
| Editorial headline | Manrope 700 with a 400 continuation, often `-0.075em`, line height 0.98 | Use 700 for the first line, 400 for the second, and line height 0.98. Select a meaningful break. |
| Body | DM Sans 400. Main body examples use 1.5–1.7 line height. | Use DM Sans 400 at 1.5, aligned left. Use 600 to call out a figure or key phrase. |
| Metadata | DM Sans, often 600, uppercase, `0.05–0.13em` tracking | Default to 600, `0.08em`, line height 1.25. Keep labels short. |
| Field Notes display | Inherited DM Sans 500, usually `-0.075em`. Georgia italic for selected words or the standfirst. | Keep Georgia italic inside the Field Notes series. Use it once per composition. |

The portfolio loads Manrope and DM Sans from Google Fonts. The offline templates use the bundled Latin subsets. Use the full family in a desktop editor for other scripts or missing characters. Manrope and DM Sans both fall back to Arial on the web, with Georgia limited to editorial accents. [Font installation and licenses](assets/README.md)

Write sentence case headlines and keep the editorial period when it lands naturally. Simple two-beat headlines work well. Let the caption carry the longer explanation. Use uppercase for series names, chapter markers, and source labels.

## Layout, texture, and components

| Element | Portfolio measurement or pattern | Media adaptation |
| --- | --- | --- |
| Margins and scale | Desktop hero 3.2% side gutters. Most sections 4% sides and `8rem` vertical padding (128 px at a 16 px root). Mobile sections 5% sides and `5rem` (80 px). | Start with `72 px` outer margins on a 1080 px canvas and `80 px` on a 1280 px thumbnail. Apply the frame's safe areas separately. |
| Grid | Main hero uses centered type and edge labels. Work uses two columns, `2rem` column gap, `7rem` row gap, and `8rem` offset for even cards at desktop. Main mobile work grid stacks at 560 px. | Use one main axis on portrait. Split into two fields in landscape when a visual adds information. Keep a consistent left edge on reading slides. |
| Rhythm | Large gaps between labeled section, heading, and evidence. Web body text stays in narrower measure than headline. | 8 px base. Common gaps of 16 and 24 px inside a group, 32 and 48 px between groups, and 64–96 px between frame zones. Body width usually 30–42 characters. |
| Corners | Project panel `1.15rem`, hero reveal `1.45rem`, education `1.3rem`. Nav and tags use about `99–100px`. | Use 24 px for evidence and UI panels at 1080 px. Use full pills for short labels. Keep the full canvas square-edged. |
| Lines and shadow | 1 CSS px dividers and outlined circles. Soft shadows appear mainly behind nav and illustrated floating UI. | Use 2 px for artwork dividers at 1080 px and 3 px for a functional glyph or diagram stroke when needed. Use clean flat sections. Add a soft shadow only to separate a floating interface from its backdrop. |
| Illustrations and stills | Work visualizes systems with a panel, node diagram, search window, task board, or editorial artwork. | Use one cropped screen, simple labeled diagram, or editorial still. Preserve a clean area for copy. Credit the image or data when needed. |

**Wordmark and profile icon.** The typographic `ld.` is sourced from the header. Use the light variant on Paper or Work Stone and the inverse variant on Charcoal or Notes Navy. The square navy avatar is an existing site icon. Give the transparent mark at least one dot diameter of clear space on every side. Start at 56 px wide on a 1080 px static canvas and move it away from app overlays. Assets include transparent PNGs for editors. [Mark files](assets/README.md#marks)

**Motifs.** The colored period is primary. A circle with `↗` signals the next action, `↓` or `→` gives direction, and a short ruled label marks the start of a section. Use `✳` for one accent or a diagram node. Give motifs a clear role and reserve the rotated stamp for the occasional editorial beat. UI evidence, character, and clarity should come from the subject.

**Motion.** The source uses a 1.1 s dot entrance, a scroll-driven expanding circular mask, and 0.8 s opacity-and-rise reveals using `cubic-bezier(.22,1,.36,1)`. Video timings and safe areas are specified separately so an editor can reproduce the feel at cut speed. [Video production guide](guidelines/FORMATS.md#video-editing)

## Keeping the kit current

When portfolio styling changes, update the **Portfolio** values in [tokens.json](tokens.json) and the [web styles and sources](assets/brand.css), then adjust this guide and render the affected templates. Preserve token names or update every consumer together. Add new formats as media adaptations with a named use case, an example frame, and a crop check. Promote a one-off color or effect to a lasting brand rule only after it has a clear repeatable role.

