---
name: Apache Johnzon
description: ASF project-site canon played straight — white ground, Open Sans, logo brand pair, mono confined to code.
colors:
  page-white: "#ffffff"
  band-grey: "#f5f5f5"
  code-grey: "#fafafa"
  border-grey: "#e1e1e1"
  control-border: "#c4c4c4"
  ink: "#333333"
  ink-soft: "#5d5d5d"
  johnzon-blue: "#0080b5"
  link-blue: "#006d99"
  link-hover: "#004f70"
  apache-brown: "#a8692b"
typography:
  display:
    fontFamily: "Open Sans, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 700
    lineHeight: 1.2
  headline:
    fontFamily: "Open Sans, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: "2rem"
    fontWeight: 700
    lineHeight: 1.25
  home-section:
    fontFamily: "Open Sans, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 700
  title:
    fontFamily: "Open Sans, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
  body:
    fontFamily: "Open Sans, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Open Sans, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 600
  code:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, Liberation Mono, monospace"
    fontSize: "0.875em"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  control: "2px"
  surface: "3px"
spacing:
  gutter: "1.25rem"
  gap: "2rem"
  gap-wide: "3rem"
  band: "3.5rem"
components:
  button-primary:
    backgroundColor: "{colors.johnzon-blue}"
    textColor: "#ffffff"
    rounded: "{rounded.control}"
    padding: "0.6rem 1.6rem"
    typography: "{typography.label}"
  button-primary-hover:
    backgroundColor: "{colors.link-blue}"
    textColor: "#ffffff"
  button-secondary:
    backgroundColor: "{colors.page-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0.6rem 1.6rem"
  copy-button:
    backgroundColor: "{colors.page-white}"
    textColor: "{colors.ink-soft}"
    rounded: "{rounded.control}"
    padding: "0.15rem 0.6rem"
  code-block:
    backgroundColor: "{colors.code-grey}"
    rounded: "{rounded.surface}"
    padding: "1rem 1.25rem"
  inline-code:
    backgroundColor: "{colors.band-grey}"
    rounded: "{rounded.control}"
    padding: "0.1em 0.35em"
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

## Overview

**Creative North Star: "The ASF Canon, Played Straight"**

This site is a deliberate execution of the Apache Software Foundation project-site
standard, at the craft level of Apache Camel and Apache Kafka. It does not try to
have "a look"; it tries to look like a well-made ASF sibling. White ground, one
self-hosted sans-serif, a two-color brand pair sampled from the project logo,
near-square corners, and plain typographic hierarchy. The visual restraint is the
identity: a Java developer should land, confirm spec compliance, copy a Maven
dependency, and never notice the design.

A prior dark "editor world" (dark ground, JetBrains Mono + Literata serif pairing,
decorative chips) was built and explicitly rejected as an AI-editorial tell. This
file records the replacement world; nothing from the rejected world may return.

**Key Characteristics:**
- Light-only white ground; there is no dark mode and none is planned
- One typeface (Open Sans) for everything except code
- Two logo-derived brand colors, used sparingly and never multiplied
- Near-square corners (2-3px) everywhere; nothing pill-shaped
- Flat surfaces separated by 1px borders and grey bands, never shadows
- No chips, badges, or decorative labels — status is plain table text

## Colors

A white page with grey structure and exactly two brand hues, both sampled from the
Johnzon logo.

### Primary
- **Johnzon Blue** (`--blue`): the logo's blue. Solid buttons, nav underlines and
  active states, focus outlines, and other large or bordered elements where the
  lighter value still reads clearly.
- **Link Blue** (`--link`): Johnzon blue darkened to hold >= 4.5:1 contrast on
  white. The default color for every hyperlink in body text, and the primary
  button's hover fill.
- **Link Hover** (`--link-hover`): a further darkening, used only for link hover.

### Secondary
- **Apache Brown** (`--brown`): the logo's brown. Used in exactly one place: the
  `h2` section headings of the home-page bands (Quickstart, Modules, Versions).
  It never appears in docs prose, buttons, or links.

### Neutral
- **Page White** (`--bg`): the ground of every page, the header, and secondary
  buttons.
- **Band Grey** (`--band`): alternating home bands, the footer, inline-code
  background, the TOC box, and the mobile docs-nav card.
- **Code Grey** (`--code-bg`): fenced code block background, one step off white so
  code reads as a surface without competing with the band grey.
- **Border Grey** (`--border`): all structural 1px borders — header bottom, band
  edges, table rules, heading underlines, blockquote bars.
- **Control Border** (`#c4c4c4`): the slightly darker border of small interactive
  controls (secondary button, copy button, mobile menu toggle).
- **Ink** (`--text`): body text and headings (headings are ink, not black, not
  brand-colored — except the home band `h2`).
- **Soft Ink** (`--text-soft`): leads, notes, descriptions, footer links,
  blockquotes, copy-button labels.

### Named Rules
**The Light-Only Rule.** The site ships one light theme. There is no
`prefers-color-scheme` query in the stylesheet and none may be added. Dark grounds
are the rejected world.

**The Logo Pair Rule.** Both brand colors come from the project logo and the
palette stops there. No new accent hues, no tints-as-new-colors; darkening the
blue for contrast (`--link`, `--link-hover`) is the only sanctioned derivation.

**The One Brown Rule.** Apache brown belongs to home-band section headings only.
If a new surface wants brown, it is not following this system.

## Typography

**Body Font:** Open Sans (with Helvetica Neue, Helvetica, Arial fallback) —
self-hosted woff2 at 400, 400 italic, 600, 700
**Code Font:** the system mono stack (ui-monospace, SFMono-Regular, Menlo,
Consolas, Liberation Mono)

**Character:** One workhorse humanist sans doing every job, differentiated by
weight and size only. Open Sans is pinned by the peer canon (Camel, Kafka); it is
not a taste choice and is not up for substitution. There is no display face, no
serif, and no branded mono font.

### Hierarchy
- **Display** (700, 2.5rem, 1.2): the home hero `h1` only. Drops to 2rem below
  700px.
- **Headline** (700, 2rem, 1.25): the `h1` of docs and standalone pages.
- **Home Section** (700, 1.75rem, apache-brown): home band `h2` headings.
- **Title** (700, 1.5rem): prose `h2`, underlined with a 1px border-grey rule.
  Prose `h3` is 1.2rem/700, `h4` is 1.05rem/600.
- **Body** (400, 1rem, 1.65): all running text; prose measure capped at 75ch
  (`--w-prose`).
- **Label** (600, 0.95rem): nav links, footer column headings, TOC summary,
  docs-index links, buttons. Never uppercase, never letterspaced.
- **Code** (mono, 0.875em): inline code and code blocks (blocks at 0.875rem,
  line-height 1.6).

### Named Rules
**The Mono-In-Code Rule.** The mono stack appears only on code surfaces: inline
`code`, fenced blocks, and the artifact coordinate line. Never in headings,
labels, navigation, or decorative text. The copy button inside a code box is
explicitly reset to the sans stack.

**The Weight-Not-Color Rule.** Hierarchy is made with weight and size. Headings
stay ink-colored; the home band `h2` is the single color exception.

## Layout

A centered 71rem page column (`--w-page`) with 1.25rem side gutters carries the
header nav, hero, band content, docs grid, and footer. Prose is further capped at
75ch inside it.

- **Header:** sticky, white, 1px bottom border, 4rem min-height; logo left (44px
  tall), 600-weight nav links right with a 2px blue underline on hover/current.
- **Home:** a white hero (two columns, 1.4fr text / 1fr logo, 3rem gap) followed
  by full-width bands alternating white and band-grey, each padded 3.5rem
  vertically and edged with 1px borders. White-on-white band boundaries use a
  top border (`band-line`) instead of a grey fill.
- **Docs:** a two-column grid — fixed 14rem sidebar, fluid prose column, 3rem
  gap. The sidebar is sticky (top 5.25rem, clearing the header) with a 2px
  left-rail on entries; the active page gets a blue rail and blue 600-weight text.
- **Standalone pages** (download, community, 404): a single centered 75ch prose
  column.
- **Footer:** band-grey, three link columns (project / resources / ASF), then a
  bordered legal row with the Apache feather (42px) and the full trademark block.
- **Spacing rhythm:** 1.25rem gutters, 2rem-3rem grid gaps, 3.5rem band padding,
  4.5rem footer clearance. No spacing token system beyond these reused steps.
- **Breakpoints:** at 900px the hero logo disappears and hero, band bodies,
  docs grid, and footer columns collapse to one column (the docs nav becomes a
  static band-grey card). At 700px the nav links swap for a bordered "Menu"
  toggle that reveals a stacked mobile list.

## Elevation & Depth

The system is completely flat. There are no box-shadows anywhere, including on the
sticky header. Depth and separation come from 1px border-grey rules and the
white / band-grey / code-grey surface steps. Motion is nearly absent: 0.15s
ease-out color/background transitions on buttons and copy buttons, smooth
scrolling — all disabled under `prefers-reduced-motion`.

### Named Rules
**The No-Shadow Rule.** Surfaces separate by border and background tone, never by
shadow. If an element needs to look distinct, give it a 1px border or a grey fill.

## Shapes

Near-square is the form language. Interactive controls and inline code round at
2px (`rounded.control`); larger surfaces — code blocks, the TOC box, the mobile
docs-nav card — round at 3px (`rounded.surface`). Nothing exceeds 3px: no
rounded-lg cards, no pills, no circles. Borders are 1px solid throughout, with the
2px weight reserved for meaningful marks: table header underlines, nav underlines,
the docs-nav rail, and focus outlines.

### Named Rules
**The Near-Square Rule.** No border-radius above 3px, ever. A radius larger than
3px is the rejected world leaking back in.

## Components

### Buttons
- **Shape:** near-square (2px radius), 0.6rem × 1.6rem padding, 600 weight, 1rem.
- **Primary:** solid Johnzon blue with white text and a matching 1px border.
- **Primary hover:** fill and border darken to link-blue; text stays white; 0.15s
  ease-out transition.
- **Secondary:** white fill, ink text, control-border (#c4c4c4) 1px border; on
  hover the text turns link-blue and the border turns Johnzon blue — the fill
  never changes.
- **Focus:** the global `:focus-visible` treatment — 2px Johnzon-blue outline,
  2px offset.

### Copy Button
The system's signature control. A small white button (0.75rem soft-ink text,
control-border, 2px radius) sits at the top-right of every code box and inline on
docs artifact lines. On success it swaps its label to "Copied" with green
(#2e7d32) text and border; on clipboard failure it shows a manual-selection
message in red (#d32f2f). Both states self-reset after 1.8s. These two colors are
component-local state feedback, not palette members.

### Code Blocks
White-adjacent code-grey surface, 1px border-grey, 3px radius, 1rem × 1.25rem
padding, horizontal scroll. Syntax highlighting is a GitHub-light-style Chroma
palette (keywords #cf222e, strings #0a3069, numbers #0550ae, comments #57606a
italic, tags/attributes #116329) with identifiers in ink and punctuation in soft
ink. Inline code sits on band-grey (or #ececec when already inside a grey band or
table cell) at 0.875em.

### Tables
Full-width, collapsed borders, 0.95rem. Left-aligned 700-weight headers over a
2px rule; body rows separated by 1px border-grey rules; generous 0.7rem × 1.25rem
cell padding; no zebra striping, no cell backgrounds. Tables wrap in a
`.table-wrap` overflow scroller. Status values ("Current", "Maintenance", "End of
life") are plain text cells.

### Navigation
- **Header nav:** 0.95rem, 600 weight, ink; hover and current state turn
  link-blue with a 2px Johnzon-blue underline. External GitHub link sits last.
- **Docs sidebar:** 0.95rem list with a 2px border-grey left rail per item; the
  current page gets a blue rail, link-blue 600-weight text. A 700-weight
  "Documentation" root link sits above, a Javadoc link below.
- **Mobile:** a bordered "Menu" toggle button (`aria-expanded`) revealing a
  plain stacked list under the header.

### TOC Box
A `details` element (open by default) on long docs pages: band-grey, 1px border,
3px radius, 0.9rem, a 600-weight "Contents" summary over a plain nested list.

## Do's and Don'ts

### Do:
- **Do** keep every page on the white ground with grey bands for rhythm; the only
  full-width tinted surfaces are home bands and the footer (band-grey #f5f5f5).
- **Do** use Johnzon blue (#0080b5) for actions and accents and link-blue
  (#006d99) for text links — the darker value exists for contrast on white.
- **Do** give every new interactive control the 2px radius, 1px border, 0.15s
  ease-out hover grammar the buttons already use.
- **Do** put a copy button on any new copy-paste artifact (dependency blocks,
  coordinates); copy-paste is the site's primary job.
- **Do** keep the ASF license header comment at the top of every new source file,
  and the trademark block plus required ASF links intact in the footer.

### Don't:
- **Don't** add a dark mode, a `prefers-color-scheme` query, or any dark surface.
- **Don't** use a serif, a branded mono, or any second typeface; Open Sans is
  pinned by the peer canon. Mono never leaves code surfaces.
- **Don't** create chips, badges, pills, or tag-like decorations — version and
  status information is plain table text.
- **Don't** exceed 3px border-radius on anything.
- **Don't** introduce new colors: no third brand hue, no colored callout boxes,
  no gradient. The logo pair plus greys is the whole palette.
- **Don't** add box-shadows; separation is borders and background tone.
- **Don't** uppercase or letterspace labels, or add kickers/eyebrows above
  headings.
