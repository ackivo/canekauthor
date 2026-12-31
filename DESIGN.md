---
name: Canek Acosta
description: Author site for Discovering Wonder. A publisher's catalogue page where the free book and its price come first.
colors:
  paper: "#ffffff"
  ink: "#121212"
  muted: "#5f5c57"
  panel: "#f6f5f3"
  line: "#e6e3de"
  rust: "#a13126"
  rust-deep: "#85281f"
typography:
  display:
    fontFamily: "Noto Serif Variable, Georgia, serif"
    fontSize: "clamp(3rem, 6vw, 4.25rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.015em"
  price:
    fontFamily: "Noto Serif Variable, Georgia, serif"
    fontSize: "2.5rem"
    fontWeight: 700
    lineHeight: 1
    fontFeature: "tnum, lnum"
  headline:
    fontFamily: "Noto Serif Variable, Georgia, serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.25
  title:
    fontFamily: "Noto Serif Variable, Georgia, serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.25
  lede:
    fontFamily: "Noto Sans Variable, system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 400
    lineHeight: 1.375
  body-lg:
    fontFamily: "Noto Sans Variable, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Noto Sans Variable, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Noto Sans Variable, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    letterSpacing: "0.14em"
  step:
    fontFamily: "Noto Sans Variable, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 700
    letterSpacing: "0.08em"
  button:
    fontFamily: "Noto Sans Variable, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    letterSpacing: "0.04em"
rounded:
  sm: "2px"
  btn: "0.3rem"
  md: "0.375rem"
spacing:
  gutter: "24px"
  gutter-lg: "40px"
  card: "28px"
  column-gap: "64px"
  section: "80px"
components:
  button-solid:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.button}"
    rounded: "{rounded.btn}"
    padding: "0 32px"
    height: "3.25rem"
  button-solid-hover:
    backgroundColor: "{colors.rust}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.btn}"
    padding: "0 32px"
    height: "3.25rem"
  button-outline-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  button-rust:
    backgroundColor: "{colors.rust}"
    textColor: "{colors.paper}"
    typography: "{typography.button}"
    rounded: "{rounded.btn}"
    padding: "0 32px"
    height: "3.25rem"
  button-rust-hover:
    backgroundColor: "{colors.rust-deep}"
  edition-card:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "{spacing.card}"
  input-email:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.btn}"
    padding: "0 16px"
    height: "3.25rem"
  footer:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    padding: "48px 24px"
---

# Design System: Canek Acosta

## Overview

**Creative North Star: "The Publisher's Catalogue"**

The site reads like a good publisher's catalogue page: a white sheet, a book cover, a title set in bold serif, and the prices laid out plainly beside it. Nothing is staged for mood. The free edition sits at $0 in the same card row as the paid editions, so the offer is stated as a fact rather than sold as a hook.

Ink does the work. Near-black type and hairline rules carry the structure; a single rust accent marks the few things that are actions or category names. Pale warm panels group the editions; everything else sits directly on paper. Period interior art (black-and-white engravings from *Pérou et Bolivie*, 1880) appears as greyscale bands, printed into the page rather than floated on it.

This world rejects the moody, full-bleed author-brand hero: no dark photographic backdrops, no atmospheric overlays, no gradients.

**Key Characteristics:**
- White paper, near-black ink, one rust accent.
- Bold serif for titles and prices; quiet sans for everything you read.
- Flat surfaces separated by hairlines and pale panels, never by shadow.
- A shared asymmetric two-column grid (0.85fr / 1.4fr) aligns header, pledge and newsletter.
- Period engravings in greyscale, multiplied into a stone ground.

## Colors

A printed-matter palette: paper, ink, one warm grey family, and a single oxidised red.

### Primary
- **Ledger Rust** (#a13126): Edition labels, the lead nav link ("Read Free"), the newsletter submit, solid-button hover, text selection and the focus ring. Never body text, never a background field.
- **Rust Deep** (#85281f): Hover state of rust-filled buttons only.

### Neutral
- **Paper** (#ffffff): Page ground and inputs.
- **Press Ink** (#121212): Headings, primary text, solid buttons, button borders, and the footer band.
- **Margin Grey** (#5f5c57): Secondary text: values line, card details, pledge body, step descriptions, meta lines, placeholders.
- **Proof Panel** (#f6f5f3): Edition-card ground and disabled input ground.
- **Hairline** (#e6e3de): Header rule, section rules, card borders, input borders at rest.

### Named Rules
**The One Red Rule.** Rust appears only where it names a category or marks an action. If a rust element is neither, it should be ink.

**The Ink Footer Rule.** The footer is the only ink-filled field on the page; text on it uses Paper at full strength for the wordmark and at 70% opacity for meta.

## Typography

**Display Font:** Noto Serif Variable (Georgia, serif fallback), bold only. Sturdy book-face serif for titles, section headings and prices.
**Body Font:** Noto Sans Variable (system-ui fallback). Neutral, highly legible text face for everything read in running lines, plus all labels and buttons.

### Hierarchy
- **Display** (700, clamp(3rem, 6vw, 4.25rem), 1.02, -0.015em): The book title in the hero. One per page.
- **Price** (700, 2.5rem, 1, tabular lining numerals): Edition prices. Numerals align across cards.
- **Headline** (700, 2.25rem, 1.25): Section headings such as "The pledge".
- **Title** (700, 1.5rem, 1.25): Minor section headings such as "Book 2 newsletter".
- **Lede** (400, 1.375rem, 1.375): Genre and values lines under the display title; first line in Ink, second in Margin Grey.
- **Body Large** (400, 1.125rem, 1.625, max 60ch): Statement paragraphs such as the pledge.
- **Body** (400, 1rem to 1.0625rem, 1.5): Card details, step descriptions, summary text.
- **Label** (700, 0.75rem, 0.14em, uppercase): Edition card names, in Rust.
- **Step** (700, 0.9375rem, 0.08em, uppercase): Numbered step links ("01 Read free"), in Ink with a tabular two-digit index.
- **Button** (700, 0.875rem, 0.04em, uppercase): All button text.
- **Small** (400, 0.875rem): Meta lines and helper text in Margin Grey.

Headings h1 to h3 use `text-wrap: balance`. Numbers that compare (prices, step indexes) use tabular lining numerals.

## Layout

A centered column (max 72rem) with 24px side gutters, widening to 40px from the `lg` breakpoint (1024px).

- **Hero:** Two columns from `md` (768px), cover and title block at 0.85fr / 1fr with 64px gap (96px at `lg`). Below `md` the cover stacks above the title, capped at 16rem wide (22rem from `sm`).
- **Shared spine:** Header, pledge and newsletter use the same 0.85fr / 1.4fr grid with a 64px gap, so their right-hand content shares one left edge.
- **Card rows:** Editions and steps are three equal columns from `sm` (640px), 20px gap (32px at `lg`); single column below.
- **Vertical rhythm:** Major sections are separated by 48px to 96px (mt-12 to mt-24); 80px is the common step. Hairline rules (`border-t` in Hairline) mark the turn into statement sections.
- **Breakpoints:** Tailwind defaults: sm 640px, md 768px, lg 1024px.

## Elevation & Depth

Flat. Depth comes from tonal panels (Proof Panel on Paper) and 1px Hairline borders, not from shadow. There is no shadow vocabulary in the system.

The sketch band uses `mix-blend-multiply` with greyscale over a stone ground (#d9d8d6) so the engraving reads as ink printed onto stock.

### Named Rules
**The Printed Page Rule.** Surfaces never lift off the page. Group with a panel and a hairline; do not add drop shadows to cards, buttons or panels.

## Shapes

Corners are barely softened, like trimmed card stock.
- **Cards:** 0.375rem radius, 1px Hairline border.
- **Buttons and inputs:** 0.3rem radius, 1.5px border.
- **Image bands:** 2px radius with clipped overflow.
- **Rules:** 1px Hairline, full container width.

No pills, no circles, no large radii.

## Components

### Buttons
Character: firm, typeset, uppercase, the same height as the input beside them.
- **Shape:** min height 3.25rem, 32px horizontal padding, 0.3rem radius, 1.5px border in Ink.
- **Solid (primary):** Ink fill, Paper text. Hover: Rust fill and border. Used for the one primary action ("Read free").
- **Outline (secondary):** Transparent, Ink text. Hover: Ink fill, Paper text. Sits beside the solid button at equal width (min 13rem from `sm`; equal flex on mobile).
- **Rust (form submit):** Rust fill and border, Paper text. Hover: Rust Deep. Disabled: 60% opacity, not-allowed cursor, hover suppressed.
- **Motion:** background, color and border transition at 160ms, cubic-bezier(0.16, 1, 0.3, 1). Zeroed under `prefers-reduced-motion`.
- **Focus:** 2px Rust outline, 3px offset (global `:focus-visible`).

### Edition Cards
Character: a catalogue entry.
- Proof Panel ground, 1px Hairline border, 0.375rem radius, 28px padding.
- Anatomy: Rust Label (edition name), Price numeral 12px below, then two Margin Grey detail lines 16px below.

### Numbered Steps
Character: a short numbered index, not cards.
- Ordered list in three columns. Each item is one link: Step type with tabular "01" index, then a Body description in Margin Grey 12px below.
- Hover underlines the step title (1.5px, 4px offset).

### Inputs
- Email field: 3.25rem min height, 16px horizontal padding, Paper ground, 1.5px Hairline border, 0.3rem radius, Rust caret, Margin Grey placeholder.
- Focus: border turns Ink.
- Disabled: Proof Panel ground, not-allowed cursor.
- Pairs with the Rust button in a row from `sm`; stacks below.

### Navigation
- Header row on the shared spine grid, closed by a 1px Hairline bottom rule, 20px vertical padding.
- Wordmark: author name, sans 700, 1.0625rem, 0.12em tracking, uppercase.
- Links: 0.9375rem sans, Ink; the lead link ("Read Free") is Rust. Hover underlines (1.5px, 6px offset). Single row from `lg`; below `lg`, a stacked list in a Paper panel under the header.
- Below `lg`, a 44px hamburger button toggles the panel. Escape, an outside click, or following a link closes it. Without JavaScript the links stay visible and the button is hidden.
- A skip link appears on focus as an Ink chip with Paper text.

### Footer
- Full-bleed Ink band, 48px vertical padding, 96px above it.
- Wordmark in serif 700, 1.125rem, 0.12em tracking, uppercase, Paper; meta in Small at Paper 70%.

### Sketch Band (signature)
- Full-container-width figure, 9rem tall (10rem from `sm`, 11rem from `lg`), engraving `object-fit: cover` in greyscale multiplied over #d9d8d6, 2px radius.
- Caption sits bottom-left in white Small semibold with a dark text shadow for legibility over the engraving.

## Do's and Don'ts

### Do:
- **Do** keep Rust (#a13126) for labels and actions only; body and headings stay Ink (#121212) or Margin Grey (#5f5c57).
- **Do** set titles, section headings and prices in Noto Serif bold; set running text, labels and buttons in Noto Sans.
- **Do** use tabular lining numerals for prices and indexes.
- **Do** group related offers in Proof Panel (#f6f5f3) cards with a 1px Hairline (#e6e3de) border.
- **Do** align statement sections to the shared 0.85fr / 1.4fr grid with a 64px gap.
- **Do** keep one solid Ink button as the primary action per view; pair it with an outline button at equal width.
- **Do** present period art as greyscale engravings multiplied into the page.

### Don't:
- **Don't** add drop shadows to cards, buttons or panels; this page is flat.
- **Don't** introduce a second accent color or tints of Rust as backgrounds.
- **Don't** build a moody dark hero, photographic backdrop, overlay or gradient.
- **Don't** put an uppercase kicker or eyebrow above headings; the Label style is only for naming items inside cards.
- **Don't** round corners beyond 0.375rem or use pill shapes.
- **Don't** use the serif for body copy or the sans for the display title.
