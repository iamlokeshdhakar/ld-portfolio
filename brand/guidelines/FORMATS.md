# Formats, crops, and export

These are **media adaptations**. Canvas sizes are working masters. Platforms can crop differently depending on the surface, so preview the actual feed, profile grid, player, and interface overlay before publishing. All positions are measured from the top-left of the master.

| Asset | Master | Type starting point and layout |
| --- | --- | --- |
| Instagram post / carousel | 1080 × 1350, 4:5 | 72 px gutters. Hook 104–120 px, slide head 74–92 px, supporting copy 38–46 px, metadata 26–28 px. Keep essential copy between y=135 and y=1215 if the same art needs a centered square crop. |
| Square post / avatar preview | 1080 × 1080, 1:1 | Compose on the square master or crop inside the protected area of a portrait. For an avatar use the existing square icon and preview the circular mask. |
| YouTube or landscape thumbnail | 1280 × 720, 16:9 brand master | 80 px gutters. Manrope 800 at 104–128 px. Aim for two lines and 3–7 words. Keep critical details out of the bottom-right 240 × 100 px, where a player may place its duration badge. |
| Reel / Short / Story | 1080 × 1920, 9:16 | Set title and identity inside x=72–900, y=300–1480. For a centered square crop, keep essential art in y=420–1500 as well. Start title at 92–116 px, support at 38–48 px. The right and bottom margins leave space for interface controls. |
| Landscape video | 1920 × 1080, 16:9 | Start with a 96 px inset. Use the same hierarchy as vertical video. Keep the lower third, captions, and any UI walkthrough annotations in separate bands. |
| Website/link share card | 1200 × 630, 40:21 | The portfolio share card is the homepage's opening on Paper: the name across the full width at Manrope 800 with the cobalt period, a role line above it, the two-line statement at the lower left, and three project cards that run off the bottom edge. It has 56 px side padding. Keep the name and the role line away from crop edges. [Original source](../../app/share-picture.jsx) |

For LinkedIn static posts, start from the portrait master. For link previews and landscape feeds, use the share card composition and check the published preview. For a square or circular profile image, use the original site icon.

Numbers clarify a sequence or series. A standalone post can use only a topic and the signature. On a dense frame, reduce words, split the frame, or add a carousel page before reducing type sizes. Check 4:5 artwork at a phone-sized preview, and evaluate thumbnails around 180 px wide before export.

## Post and carousel

1. **Stand-alone post.** Place the category and light mark above a Paper composition. Lead with one statement, follow with one optional supporting sentence, and finish with a useful source, series name, or date.
2. **Cover.** Give the first beat Manrope 700 or 800 and the second beat 400. Add a page counter to a sequenced post. Use image evidence on the cover only if it clarifies the hook.
3. **Middle.** Keep the grid and page counter fixed. Show one finding, screenshot, or step per page. A Work Stone or Notes Lilac proof panel separates evidence from narration. Label axes, decisions, units, and benchmarks clearly.
4. **Close.** Use Charcoal and Paper with one takeaway or action. Match the label and alignment of the opening. The closing frame can hold the link destination, byline, or invitation to read.

A 5-slide starting sequence is hook, context, decision, proof, takeaway. A 3-slide post can use the cover, one proof slide, and a close. Review text from each slide in order and repeat the core takeaway in the post caption or alt text.

## Thumbnails and videos

For a thumbnail, use an asymmetric text-and-evidence split. Start with about 55% of the available width for the headline and 45% for one product image, face, or diagram. Use Paper for clarity, Notes Navy for an essay, or the blue reveal for an announcement or turning point. Keep any face and the headline away from the duration area. Test the image and hook without relying on the tiny wordmark or label.

### Video editing

Use an existing talking head, screen capture, or illustrative b-roll as the primary image. Keep skin and UI colors recognizable. Carry the brand in titles, a solid caption panel when needed, occasional markers, and the transitions between chapters.

| Element | Production starting point |
| --- | --- |
| Hook | Lead on the best footage or a title card within the first second. Hold readable text through the first thought. |
| Title / chapter | Rise 24 px while fading in over 360 ms. Use `(.22, 1, .36, 1)` easing. When opening a major chapter, use the blue circular reveal from the frame center over about 500 ms, then settle on a stable title. Use a straight cut or fade where a reveal would interrupt the story. |
| Accent dot | Use the dropped dot for the opening or end card. Start 0.7 em above the baseline at 60% size, settle in about 320 ms, and allow one light squash near landing. At 30 fps this is about 10 frames. |
| Lower third | Charcoal panel with Paper text and a Periwinkle label. Start with 48 px Manrope 700 and 26 px DM Sans 600 in a vertical master. Fade or rise over 240 ms, hold 2–3 seconds, and dismiss before it collides with captions. The example puts it near y=1100. |
| Captions | DM Sans 600, about 48 px at 1080 px width, line height 1.2, two lines maximum. Use Paper on a Charcoal panel when footage changes brightness. Place inside the safe area and leave room for the lower third or show it at a separate time. Supply a clean SRT or VTT alongside burned-in captions when possible. |
| End card | Charcoal or Notes Navy with light mark, one action, and portfolio URL. Hold for 1.5–2 seconds after the title settles. |
| Audio | Keep dialogue first. Use a single quiet accent sound if it suits a chapter reveal and avoid requiring it to understand the edit. |

Time these relative to the speech and use a static version where motion would make a frame harder to read. At 30 fps, 240/360/500 ms are approximately 7/11/15 frames.

## Export and reuse

- Open the [template gallery](../templates/index.html) for eight frame examples. Follow a **Full-size frame** link before editing copy for an export. Edits last for that page session. To keep a draft, duplicate the `brand/` folder and update the sample copy in `templates/index.html`, or reconstruct the frame as editable layers in your design tool.
- Use the [rendered PNGs](../templates/previews/) as visual references in a design editor. The [video overlay PNG](../templates/previews/video-overlay.png) has an alpha channel. It is a position and style reference for the sample caption and lower third.
- To capture edited text from a full-size frame in Chromium DevTools, inspect the visible `article.frame` and use **Capture node screenshot**. Use a viewport at least as large as the master and set device pixel ratio to 1 for exact pixels. For a customized video overlay with alpha, assemble the editable overlay layers in your editor and export with transparency.
- Export text or flat diagrams as sRGB PNG. Use sRGB JPEG where a photo-heavy file needs to be smaller. Keep a separate editable master and check line breaks, label contrast, and thumbnail crops on the actual exported file.
- For video delivery, start with progressive H.264 MP4, AAC audio, Rec.709 SDR, and the timeline's source frame rate. Keep a clean master as well as any subtitled version. For overlays, import a transparent asset as PNG or SVG when supported.
- Use names such as `2026-12-08-retrieval-carousel-01.png` or `retrieval-short-9x16-v02.mp4` so versions and slide order remain clear.

