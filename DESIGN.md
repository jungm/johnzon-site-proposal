---
name: Apache Johnzon
description: An editor world — dark charcoal or cool-paper light, chosen by the OS — where highlighted JSON appears as real content while chrome stays plain.
colors:
  editor-ground: "#14171d"
  panel-raise: "#1a1e26"
  panel-inset: "#10131a"
  hairline-edge: "#262c38"
  gutter-gray: "#566078"
  plain-text: "#ccd3dd"
  soft-text: "#98a1b0"
  key-blue: "#7cb8ff"
  string-green: "#a3d97d"
  number-amber: "#e5b567"
  keyword-red: "#f28779"
  comment-gray: "#8a93a2"
  punctuation: "#7c8596"
  selection-blue: "#2b4a75"
  selection-text: "#e8eef7"
  string-hover: "#bfe89e"
  key-hover: "#9ac7ff"
  shadow-ink: "rgba(0, 0, 0, 0.7)"
  light-editor-ground: "#f6f7f9"
  light-panel-raise: "#ffffff"
  light-panel-inset: "#eef0f4"
  light-hairline-edge: "#d9dee6"
  light-gutter-gray: "#808b9f"
  light-plain-text: "#23272f"
  light-soft-text: "#565f6f"
  light-key-blue: "#175fc0"
  light-string-green: "#3c7a15"
  light-number-amber: "#8a5606"
  light-keyword-red: "#b3392c"
  light-comment-gray: "#5f6877"
  light-punctuation: "#6f7887"
  light-selection-blue: "#cfe0f7"
  light-selection-text: "#14171d"
  light-string-hover: "#2f6410"
  light-key-hover: "#0f4a9c"
  light-shadow-ink: "rgba(23, 33, 51, 0.35)"
typography:
  body:
    fontFamily: "JetBrains Mono, ui-monospace, Cascadia Code, monospace"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  prose:
    fontFamily: "Literata, Georgia, serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.75
  document:
    fontFamily: "JetBrains Mono, ui-monospace, Cascadia Code, monospace"
    fontSize: "clamp(0.95rem, 0.75rem + 0.9vw, 1.3rem)"
    fontWeight: 400
    lineHeight: 1.85
  pointer-heading:
    fontFamily: "JetBrains Mono, ui-monospace, Cascadia Code, monospace"
    fontSize: "clamp(1.35rem, 1.1rem + 1vw, 1.75rem)"
    fontWeight: 700
    letterSpacing: "-0.01em"
  section-key:
    fontFamily: "JetBrains Mono, ui-monospace, Cascadia Code, monospace"
    fontSize: "1.3rem"
    fontWeight: 700
    letterSpacing: "-0.01em"
  label:
    fontFamily: "JetBrains Mono, ui-monospace, Cascadia Code, monospace"
    fontSize: "0.8rem"
    fontWeight: 500
    letterSpacing: "0.05em"
  brand:
    fontFamily: "JetBrains Mono, ui-monospace, Cascadia Code, monospace"
    fontSize: "1.05rem"
    fontWeight: 700
  nav:
    fontFamily: "JetBrains Mono, ui-monospace, Cascadia Code, monospace"
    fontSize: "0.95rem"
  tagline:
    fontFamily: "Literata, Georgia, serif"
    fontSize: "1.125rem"
    lineHeight: 1.7
  code:
    fontFamily: "JetBrains Mono, ui-monospace, Cascadia Code, monospace"
    fontSize: "0.875rem"
    lineHeight: 1.7
  small:
    fontFamily: "JetBrains Mono, ui-monospace, Cascadia Code, monospace"
    fontSize: "0.9rem"
  note:
    fontFamily: "Literata, Georgia, serif"
    fontSize: "0.95rem"
  fine:
    fontFamily: "JetBrains Mono, ui-monospace, Cascadia Code, monospace"
    fontSize: "0.85rem"
  micro-chip:
    fontFamily: "JetBrains Mono, ui-monospace, Cascadia Code, monospace"
    fontSize: "0.72rem"
  micro-tag:
    fontFamily: "JetBrains Mono, ui-monospace, Cascadia Code, monospace"
    fontSize: "0.7rem"
  micro-mobile-chip:
    fontFamily: "JetBrains Mono, ui-monospace, Cascadia Code, monospace"
    fontSize: "0.65rem"
rounded:
  focus: "2px"
  tag: "3px"
  chip: "4px"
  box: "6px"
  doc: "8px"
spacing:
  line: "0.4rem"
  gap: "1rem"
  block: "1.5rem"
  col: "2.5rem"
  band: "3.5rem"
components:
  copy-chip:
    backgroundColor: "color-mix(in srgb, {colors.number-amber} 12%, transparent)"
    textColor: "{colors.number-amber}"
    rounded: "{rounded.chip}"
    padding: "0.1em 0.6em"
  copy-chip-done:
    backgroundColor: "color-mix(in srgb, {colors.string-green} 12%, transparent)"
    textColor: "{colors.string-green}"
  copy-chip-fail:
    backgroundColor: "color-mix(in srgb, {colors.keyword-red} 12%, transparent)"
    textColor: "{colors.keyword-red}"
  codebox:
    backgroundColor: "{colors.panel-inset}"
    rounded: "{rounded.box}"
    padding: "1rem 1.25rem"
  doc-panel:
    backgroundColor: "{colors.panel-inset}"
    rounded: "{rounded.doc}"
  mod-tag:
    textColor: "{colors.comment-gray}"
    rounded: "{rounded.tag}"
    padding: "0.05em 0.5em"
  nav-key:
    textColor: "{colors.soft-text}"
  nav-key-active:
    textColor: "{colors.key-blue}"
---
<!--
  Licensed to the Apache Software Foundation (ASF) under one
  or more contributor license agreements.  See the NOTICE file
  distributed with this work for additional information
  regarding copyright ownership.  The ASF licenses this file
  to you under the Apache License, Version 2.0 (the
  "License"); you may not use this file except in compliance
  with the License.  You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

  Unless required by applicable law or agreed to in writing,
  software distributed under the License is distributed on an
  "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
  KIND, either express or implied.  See the License for the
  specific language governing permissions and limitations
  under the License.
-->

# Design System: Apache Johnzon

<!-- Recorded post-build from the shipped code (assets/css/main.css, layouts/, assets/js/site.js).
     Qualitative language derived by the documenter from the build and the direction contract
     embedded in layouts/baseof.html; no user interview was held (subagent run, inline role). -->

## Overview

**Creative North Star: "The Living JSON Document"** (seed 50f763c5)

Highlighted JSON is the site's material, but only where JSON is real content: the hero is a line-numbered parsed object with fold buttons and a blinking caret (the product's own material as demo), code blocks are tokenized, and the 404 shows a error object. Chrome is deliberately plain — a normal wordmark, plain lowercase nav words, plain headings, a plain footer. The world refuses both the category default (light OSS docs page, three feature cards) and the full JSON-costume chrome of the first iteration (nav-as-keys, quoted-key headings, pointer-path prefixes, footer brace), which was removed at the user's direction.

The world is an editor with two OS-selected themes — dark charcoal and cool-paper light, switched purely by `prefers-color-scheme` with no toggle and no JS: panels that inset rather than lift, 1px hairline edges, a gutter of absolute line numbers, and a strict five-color semantic token palette where every color means a grammatical role, never decoration. Two typographic voices split the work — JetBrains Mono carries all structure, Literata carries all documentation prose.

**Key Characteristics:**
- JSON as content, never as costume: the hero document, code samples, and the 404 error object speak JSON; nav, title, headings, labels, and footer stay plain.
- Color = grammar: blue keys, green strings, amber numbers/literals, red keywords/warnings, gray comments, muted punctuation.
- Editor materiality: inset panels recessed below the ground, hairline borders, line-number gutters, a single deep ambient shadow on the hero document — in both the dark charcoal and cool-paper light themes.
- Copy-paste first: amber copy chips sit inside the document and on every codebox; the dependency snippet is the primary action.
- Quiet motion: a blinking caret and 0.15s chip transitions — all disabled under reduced motion.

## Colors

A syntax-highlighting theme, not a brand palette: three grounds, two text neutrals, and five semantic accents that map one-to-one onto JSON token roles. Every role exists in two themes — the dark charcoal editor theme (canonical values below) and a cool-paper light theme (`light-*` values in the frontmatter, e.g. ground #f6f7f9, key blue #175fc0) — selected by the OS via `prefers-color-scheme` in one `@media` block in `main.css`; no color is defined outside the two token blocks. Light accents are the same hues re-derived darker to hold ≥4.5:1 on the paper grounds; both themes keep the same recess logic (inset darker than ground, raise lighter).

### Primary
- **Key Blue** (#7cb8ff, `--key`): JSON object keys inside code surfaces, the default link color, nav hover/current, the focus outline, fold-button and TOC-link hover, and the blinking caret. The single interaction accent.

### Secondary
- **String Green** (#a3d97d, `--str`): JSON string values, links inside the hero document, and artifact coordinates — a green string is a place you can go. Also the copy-chip success state. Hover brightens to #bfe89e.
- **Number Amber** (#e5b567, `--num`): numeric literals, inline `code` in prose, and the copy-chip resting state — the color of the copyable artifact.

### Tertiary
- **Keyword Red** (#f28779, `--kw`): language keywords in code samples, warnings (`.mod-tag.warn`, EOL), the 404 exception name, and the copy-chip failure state. The alarm register; used sparingly.
- **Comment Gray** (#8a93a2, `--cmt`, always italic when a comment): annotations, table headers, breadcrumbs, band notes, tag text — anything the parser would skip.
- **Punctuation** (#7c8596, `--p`): braces, colons, and quotes inside code surfaces; list markers; the external-link ↗. Structure's quietest voice.

### Neutral
- **Editor Ground** (#14171d, `--bg`): the page. There is exactly one ground; the header reuses it at 88% opacity with `backdrop-filter: blur(8px)`.
- **Panel Raise** (#1a1e26, `--bg-raise`): slightly lifted surfaces — inline code chips, TOC box, mobile docs-nav box.
- **Panel Inset** (#10131a, `--bg-inset`): recessed surfaces — the hero document, codeboxes, `pre` blocks, the footer.
- **Hairline Edge** (#262c38, `--edge`): every border, rule, and row divider, always 1px solid.
- **Gutter Gray** (#566078, `--gutter`): line numbers, fold buttons at rest, module indices, the footer comment.
- **Plain Text** (#ccd3dd, `--fg`) / **Soft Text** (#98a1b0, `--fg-soft`): body text and secondary/muted text (nav at rest, descriptions, taglines).
- **Selection Blue** (#2b4a75): `::selection` background with #e8eef7 text.

### Named Rules
**The Grammar Rule.** Inside code and document surfaces, color is assigned by token role, never decoration: keys blue, strings green, literals amber, warnings red, comments gray italic, punctuation muted. Outside those surfaces, chrome uses the neutral text colors with key blue as the single interaction accent.

**The Content Rule.** JSON notation (quotes, braces, colons, `//` comments) may appear only where JSON or code is the actual content: the hero demo document, code blocks, the 404 error object. Navigation, titles, headings, labels, and footer are written as plain words.

**The One Ground Rule.** One ground per theme, three surface levels (`--bg`, `--bg-raise`, `--bg-inset`). Theme choice belongs to the OS (`prefers-color-scheme`), never to a per-section decision: no alternate section backgrounds, no gradients, no in-page theme toggle.

## Typography

**Structure Font:** JetBrains Mono (with ui-monospace, "Cascadia Code", monospace) — weights 400, 400 italic, 500, 700; self-hosted woff2.
**Prose Font:** Literata (with Georgia, serif) — weights 400, 400 italic, 600, 700; self-hosted woff2.

**Character:** An editor pane with a book inside it. Mono is the site's default voice — body, nav, headings, tables, labels — and Literata appears only where a human reads paragraphs.

### Hierarchy
- **Page heading / h1** (`.ptr`: 700, clamp(1.35rem, 1.1rem + 1vw, 1.75rem), letter-spacing -0.01em, mono): page titles and home band headings, plain words.
- **Document lines** (`.doc-lines`: 400, clamp(0.95rem, 0.75rem + 0.9vw, 1.3rem), line-height 1.85, mono): the hero/404 JSON body; the largest running text on the site.
- **Prose h2** (700, 1.3rem, mono): plain words, no dressing.
- **Prose h3** (500, 1.05rem, mono, key blue) / **Prose h4** (500, 0.95rem, mono, soft text).
- **Body prose** (`.prose p, li`: Literata 400, 1.0625rem, line-height 1.75, max-width 70ch via `--w-prose`).
- **Body mono default** (400, 1rem, line-height 1.6): everything outside `.prose` paragraphs.
- **Label** (500, 0.8rem, letter-spacing 0.05em): table headers; tags run 0.7rem with 0.04em tracking.

### Named Rules
**The Two Voices Rule.** JetBrains Mono owns structure — nav, headings, keys, labels, tables headers, code. Literata owns reading — paragraphs, list bodies, descriptions, notes, the trademark block. No third face, no display font, no sans-serif.

**The Plain Heading Rule.** Headings are plain words in bold mono. No pseudo-element quotes, no path prefixes, no kickers — the mono voice alone marks structure.

## Layout

- **Page container:** max-width 74rem (`--w-page`), centered, 1.5rem side padding, on every band, nav, and grid.
- **Prose measure:** 70ch (`--w-prose`).
- **Home:** a full-width hero document (padding-top clamp(2rem, 6vh, 5rem)), then stacked `.band` sections (padding 3.5rem top / 1rem bottom) — quickstart (two-column `minmax(0,1fr)` grid, 2.5rem gap), modules (bordered list rows with `[n]` counters, grid 3rem / 16rem / 1fr), versions (table in an `overflow-x: auto` wrap).
- **Docs:** `.docs-grid` — 15rem sticky sidebar (top 4.5rem) + `minmax(0, 1fr)` article, 3.5rem gap.
- **Document grid:** `.doc-lines` is a two-column grid, 3.5rem gutter + 1fr lines; indentation is literal (`.in1` 2ch, `.in2` 4ch); lines are `white-space: nowrap` with the panel scrolling horizontally.
- **Header:** sticky, translucent blurred ground, baseline-aligned flex nav, 2rem gap.
- **Rhythm:** hairline `--edge` borders separate rows and sections; vertical spacing steps observed are 0.4 / 1 / 1.1 / 1.5 / 2.5 / 3.5 / 4.5rem.
- **Responsive:** ≤900px — quickstart and docs grids collapse to one column, docs-nav becomes a static bordered box, module rows lose their index column. ≤700px — nav collapses to a bordered `menu` text button revealing a mobile list, document gutter narrows to 2.25rem, document lines wrap (`white-space: normal`), font sizes step down.

## Elevation & Depth

Flat-by-inset: depth is conveyed by *recessing* panels (darker `--bg-inset` behind a 1px `--edge` border), not by lifting them. The single shadow in the system is the hero document's deep ambient drop (`box-shadow: 0 16px 48px -24px rgba(0,0,0,0.7)`) — the page's one physical object. The sticky header separates by translucency + blur + a bottom hairline, not by shadow.

**The Inset Rule.** New surfaces get darker, not shadows. `--bg-inset` + 1px `--edge` is the container recipe; `--bg-raise` is reserved for small inline lifts (code chips, the TOC).

## Shapes

Rectangles with barely-softened corners, scaled to size: 3px tags, 4px chips/buttons, 6px codeboxes/TOC/mobile nav, 8px only for the hero document. Borders are always 1px solid `--edge` (accent-tinted via `color-mix` only on chips and warn tags). No pills, no circles, no clipped or angled geometry. Icons do not exist as a system — the only glyphs are text characters the world natively speaks: `↗` external-link marker, `✓` copy confirmation, and the JSON punctuation itself.

## Components

### Button (CTA)
Solid key-blue rectangle (`.btn`): mono 500 at 0.95rem, dark inset text (#10131a), 4px radius, `0.55rem 1.4rem` padding; hover lightens to #9ac7ff. Ghost variant (`.btn-ghost`): transparent fill, plain text, 1px `--edge` border; hover raises to `--bg-raise`. Used for the hero's Get started / Download pair; at most one solid button per view.

### Copy Chip (signature)
The primary action of the site, always adjacent to the thing it copies.
- **Style:** mono 0.72em, number-amber text on a 12% amber `color-mix` fill, 1px 45%-amber border, 4px radius, `0.1em 0.6em` padding.
- **Hover:** fill deepens to 22% amber (background/color transition 0.15s ease-out).
- **Copied:** text becomes `copied <artifact> ✓`, recolors to string green (`.done`); reverts after 1.8s.
- **Failed:** text explains the block, recolors to keyword red (`.fail`); reverts after 1.8s.
- **Placement:** inline after the `"latest"` value in the hero; absolutely positioned top-right (0.6rem inset) inside codeboxes.

### Document Panel (signature)
The hero/404 object: `--bg-inset`, 1px edge, 8px radius, the one deep shadow, `overflow-x: auto`. CSS counters number the gutter. Links inside are green strings; the get_started line carries a blinking key-blue caret. Kept to roughly a dozen lines so the whole object fits one viewport; collection values sit on one line.

### Navigation
- **Brand:** `Apache **Johnzon**` — "Apache" soft-text regular, "Johnzon" bold plain-text; the bold half turns key-blue on hover.
- **Items:** plain lowercase words (0.95rem) in soft text; hover and `aria-current` turn key blue (current also 500 weight). External `github` link carries a punctuation-gray `↗`.
- **Docs sidebar:** "Documentation" root label (plain, 500) over a plain lowercase page list with a 1px left rail per item; hover key blue, current plain-text 500 with a key-blue rail; sticky at top 4.5rem.
- **Mobile:** bordered `menu` text button (1px edge, 4px radius) revealing a plain hidden list under the header.

### Codebox
`--bg-inset`, 1px edge, 6px radius, `pre` at 0.875rem / line-height 1.7, horizontal scroll, optional corner copy chip. Syntax coloring is hand-tokenized in HTML on home, and Chroma classes mapped onto the same five tokens in Markdown content.

### Tags (`.mod-tag`)
Tiny mono chips (0.7rem, comment gray, 1px edge, 3px radius) for statuses — `stable`, `current`, `maintenance`; the `warn` variant recolors text and border to keyword red (`EOL`).

### Module List
Bordered rows (`1px --edge` top and per-row) with gutter-gray `[0]…[n]` CSS-counter indices, green 500-weight module-name links, optional tag, and a Literata description capped at 62ch.

### Tables
Borderless except hairline row rules; headers are mono 500, 0.8rem, comment gray, 0.05em tracking; version numbers amber, coordinates in `code`. Always wrapped in `overflow-x: auto`.

### TOC / Details
`<details class="toc">` open by default: `--bg-raise`, 1px edge, 6px radius, summary reads `Contents`; only rendered when the page TOC is non-trivial.

### Page furniture
Every docs/single page opens with a comment-gray breadcrumb of its literal URL path (`.crumb`), then the `.ptr` h1. Docs pages may carry a green artifact-coordinate line with a copy chip, and close with a plain `Next: <page> →` link above a hairline. The footer is plain: ASF link row and the Literata trademark block on `--bg-inset`.

## Motion

(Recorded here with the components it affects; all motion is disabled wholesale under `prefers-reduced-motion: reduce`, which also reverts smooth scrolling.)

- **Caret blink:** 1.1s `steps(1)` opacity blink on the hero's `get_started` line.
- **Micro-transitions:** copy-chip background/color 0.15s ease-out. Nothing else animates — no scroll effects, no hover lifts, no page transitions.

## Do's and Don'ts

### Do:
- **Do** express demos, examples, and machine output as highlighted JSON in an inset document or codebox panel; keep chrome in plain words.
- **Do** give every copyable artifact (dependency, coordinate, snippet) an adjacent amber copy chip with the done/fail states wired.
- **Do** write page content as plain Markdown and let `.prose` dress it — Literata paragraphs, plain mono headings, amber inline code, inset pre blocks.
- **Do** contain anything wide (tables, document lines, code) in its own `overflow-x: auto` panel, and give grid tracks holding code `minmax(0, 1fr)`; the page body never scrolls horizontally.
- **Do** keep new sections inside `--w-page` (74rem) with 1.5rem side padding and hairline `--edge` separation.

### Don't:
- **Don't** dress chrome as JSON — no quoted nav keys, no colon-suffixed or slash-prefixed headings, no footer braces; that costume was explicitly removed at the user's direction.
- **Don't** use cards, kickers/eyebrows, badges-as-decoration, or a three-feature-card grid — the world was built as a refusal of that default.
- **Don't** introduce new colors, gradients, or lifted shadows; the five semantic tokens plus neutrals — each defined once per theme in the two `:root` token blocks — are the entire palette, and the hero document owns the only shadow. Never hardcode a color at a use site: a value outside the token blocks breaks one of the two themes.
- **Don't** add icon sets or glyph fonts; the permitted glyphs are the text characters already in use (`↗ ✓ →`, and JSON punctuation inside code surfaces).
- **Don't** set structural text (headings, nav, labels, tables) in Literata or prose paragraphs in mono — the two voices never swap jobs.
- **Don't** animate beyond the established grammar (one-shot ignite, caret blink, 0.15s chip transitions), and never without the reduced-motion kill switch already in place.
