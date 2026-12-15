---
name: Shorten
description: A monochrome, type-led URL shortener at Vercel-dashboard craft.
colors:
  ink: "#0A0A0A"
  ink-2: "#333333"
  muted: "#666666"
  faint: "#737373"
  host-grey: "#8F8F8F"
  border-hover: "#A3A3A3"
  line-strong: "#D4D4D4"
  line: "#EAEAEA"
  hover: "#F2F2F2"
  wash: "#FAFAFA"
  paper: "#FFFFFF"
  ok: "#0A7A3D"
  err: "#C4161C"
typography:
  display:
    fontFamily: "Geist, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(28px, 4.2vw, 40px)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.04em"
  result:
    fontFamily: "Geist Mono, ui-monospace, Cascadia Code, Consolas, monospace"
    fontSize: "clamp(22px, 3.6vw, 34px)"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Geist, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "30px"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Geist, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "18px"
    fontWeight: 600
    letterSpacing: "-0.02em"
  lede:
    fontFamily: "Geist, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Geist, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.55
  code:
    fontFamily: "Geist Mono, ui-monospace, Cascadia Code, Consolas, monospace"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  label:
    fontFamily: "Geist, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "14px"
    fontWeight: 550
  small:
    fontFamily: "Geist, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "13.5px"
    fontWeight: 400
  caption:
    fontFamily: "Geist, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "13px"
    fontWeight: 400
  column-head:
    fontFamily: "Geist, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "12.5px"
    fontWeight: 400
  kbd:
    fontFamily: "Geist Mono, ui-monospace, Cascadia Code, Consolas, monospace"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1
rounded:
  kbd: "5px"
  focus: "6px"
  control: "8px"
  dot: "50%"
spacing:
  xs: "8px"
  sm: "10px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  2xl: "28px"
  3xl: "32px"
  4xl: "48px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.control}"
    padding: "0 18px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.ink-2}"
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 18px"
    height: "44px"
  button-secondary-hover:
    backgroundColor: "{colors.hover}"
  button-copied:
    backgroundColor: "{colors.ok}"
    textColor: "{colors.paper}"
  icon-button:
    textColor: "{colors.muted}"
    rounded: "{rounded.control}"
    size: "44px"
  icon-button-hover:
    backgroundColor: "{colors.hover}"
    textColor: "{colors.ink}"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 14px"
    height: "44px"
  input-filter:
    height: "36px"
  link-row:
    rounded: "{rounded.control}"
    padding: "12px"
  link-row-hover:
    backgroundColor: "{colors.wash}"
  header:
    backgroundColor: "{colors.paper}"
    height: "64px"
---

# Design System: Shorten

## Overview

**Creative North Star: "The Ink Ledger"**

The category standard done the Vercel way: monochrome, type-led, hairline sections on plain white. There are no cards and no tinted ground. Sections are separated by 1px hairlines and whitespace; type size and weight carry the hierarchy. The newest short link is the page's payoff, set large in Geist Mono and already on the clipboard.

There is no brand hue. Primary actions are near-black ink; green appears only when something has been copied, red only for errors. Geist and Geist Mono are self-hosted and are a deliberate user choice to meet the Vercel bar, not a default. Density is calm: an 880px column, 15px body, 44px controls.

Marketing heroes, feature tours and Tailwind-blue cards on a grey ground are rejected.

**Key Characteristics:**
- White ground, ink text, a short grey ramp; no accent hue.
- Black primary buttons; green only for "copied", red only for errors.
- Geist with tight negative tracking at heading sizes; Geist Mono for short codes and URLs.
- Hairline sections, flat surfaces, one soft focus halo.
- One working radius (8px) on every control and row.

## Colors

A strict greyscale on white, with two state colors that never decorate.

### Primary
- **Ink** (ink): text, headings, primary button fill, focus outline, caret, text selection fill, the brand mark square. Hover on the primary button lifts to **Ink Two** (ink-2), which also colors the destination host in list rows.

### Neutral
- **Paper** (paper): the page, inputs, secondary buttons, text on ink.
- **Muted** (muted): lede, secondary text, link destinations, counts, timestamps, unselected tabs, icon buttons, kbd text.
- **Faint** (faint): placeholders, list column headers, the link count beside the H2, the password note.
- **Host Grey** (host-grey): the host part of the large result URL only, so the code reads first. Legible because it is only ever set at 22-34px.
- **Hairline** (line): header rule, section rules, tab track rule, row dividers.
- **Hairline Strong** (line-strong): input, secondary-button and kbd borders.
- **Border Hover** (border-hover): input border on hover only.
- **Hover** (hover): secondary and icon button hover, the new-row flash, skeleton bars.
- **Wash** (wash): list row hover.

### State
- **Copied Green** (ok): the result status dot, the copy button's done fill for 2s, the done tick on row icon buttons.
- **Error Red** (err): inline error text and the invalid input border.

### Named Rules
**The No Hue Rule.** Nothing is colored to look branded. Ink acts; greys explain; green and red report an event and then go away.

**The Green Means Copied Rule.** Green appears only on the clipboard success path. It never marks links, counts, or generic success.

## Typography

**Display / Body Font:** Geist (self-hosted, variable 100-900, latin, latin-ext and Vietnamese subsets; ui-sans-serif, system-ui, Segoe UI fallbacks)
**Mono Font:** Geist Mono (self-hosted; ui-monospace, Cascadia Code, Consolas fallbacks)

**Character:** Geist is the user's deliberate choice, the Vercel house face, tracked tight at heading sizes. Mono marks machine output: short codes, URLs and key hints.

### Hierarchy
- **Display** (600, clamp(28px, 4.2vw, 40px), 1.1, -0.04em): the workspace H1.
- **Result** (Mono 500, clamp(22px, 3.6vw, 34px), 1.2, -0.03em): the new short URL; host in Host Grey, code in Ink. Wraps anywhere.
- **Headline** (600, 30px, -0.04em): the auth H1.
- **Title** (600, 18px, -0.02em): section H2. The brand wordmark uses 600, 15px, -0.02em.
- **Lede** (400, 16px, 1.55, max 52ch): muted line under each H1.
- **Body** (400, 15px, 1.55): base text and input text.
- **Code** (Mono 500, 15px, 1.3, -0.01em): short codes in list rows.
- **Label** (550, 14px): buttons. Tabs, header text and the filter input use 14px at 500/400.
- **Small** (400, 13.5px): field labels (500), errors, destinations, clicks, timestamps.
- **Caption** (400, 13px): result status line, password note, reveal toggle.
- **Column Head** (400, 12.5px, faint): list column headers.
- **Kbd** (Mono 500, 12px): keyboard hints.

Emphasis weights are 600 (headings), 550 (buttons, click counts, empty-state title) and 500 (mono, labels, host in rows).

### Named Rules
**The Tight Tracking Rule.** Tracking tightens as size grows: -0.04em at 30-40px, -0.03em on the result URL, -0.02em at 15-18px headings, -0.01em on mono codes. Body text stays at normal tracking.

**The Tabular Figures Rule.** Counts, clicks and timestamps use `font-variant-numeric: tabular-nums`.

## Layout

Header 64px, full width, hairline bottom, side padding `clamp(16px, 4vw, 40px)`. Content is one centered 880px column with `clamp(16px, 4vw, 32px)` side padding and 96px bottom padding. The create section opens 72px from the top; the auth column narrows to 380px with 88px vertical padding. Sections are divided by a 1px hairline, never boxed.

The input and primary button sit in a row with a 10px gap. The result is a two-column grid (URL, then the copy button bottom-aligned) with a 6px / 24px gap. The links list is a grid of `minmax(0,1fr) 96px 120px 44px` with 16px gaps; rows bleed 12px past the column so their hover wash aligns the text to the column edge.

Spacing in use: 8, 10, 12, 16, 20, 24, 28, 32, 48px, with 72/88/96px for section openings.

At 640px and below: the shorten form stacks, the result collapses to one column with a full-width copy button, the time column and header email hide, the kbd hint hides, the filter goes full width, and the create/auth top padding drops to 40/48px.

## Elevation & Depth

Flat. Depth comes from whitespace and 1px hairlines on white. The only shadow is the focus halo on inputs. Keyboard focus is a 2px ink outline at 2px offset with a 6px radius.

### Shadow Vocabulary
- **Focus halo** (`box-shadow: 0 0 0 3px rgba(10,10,10,.08)`): focused inputs, paired with an ink border.

### Named Rules
**The Hairline Not Box Rule.** Sections, the header and list rows separate with 1px hairlines. No cards, no panel shadows.

## Shapes

One working radius: 8px on inputs, buttons, icon buttons and list rows. 6px on the focus outline, 5px on kbd keys and skeleton bars, a full circle on the 6px status dot. The brand mark is a 32-unit ink square with a 7-unit radius carrying a white diagonal slash. Borders are 1px solid; the kbd key adds a 2px bottom border as a keycap. Long destinations truncate with an ellipsis; the result URL wraps.

## Components

### Buttons
- **Shape:** 8px radius, 44px tall, 0 18px padding, 550 weight at 14px, 1px border.
- **Primary:** Ink fill, white text. Hover to Ink Two. Busy state: disabled at 0.55 opacity, progress cursor, label ending in an ellipsis.
- **Secondary:** Paper fill, Hairline Strong border; hover to Hover grey. The result copy button (min 150px) is secondary and turns Copied Green with white text for 2s after copying.
- **Icon:** 44px square, no border, muted; hover Hover grey with ink icon. In list rows it is hidden until row hover or focus (always visible on touch); on copy it shows a green tick.
- **Link:** no chrome, muted 14px, hover to ink.
- **Focus:** 2px ink outline, 2px offset. Transitions are 0.15s.

### Inputs / Fields
- **Style:** Paper fill, 1px Hairline Strong border, 8px radius, 44px tall, 0 14px padding, 15px. The filter variant is 36px tall at 14px, max 260px.
- **Hover:** border to Border Hover.
- **Focus:** border to Ink plus the focus halo; native outline removed.
- **Error:** `aria-invalid` turns the border Error Red; the message sits 10px below in 13.5px red with an inline alert icon and `role="alert"`.
- **Labels:** above the field, 13.5px / 500, 8px gap. The password field carries an inline text toggle on the right.

### Navigation
A 64px white header with a hairline bottom: the 24px ink mark and "Shorten" wordmark on the left; email and a link-style log-out on the right.

### Underline Tabs
Login / register switch: two equal columns over a hairline. Tabs are 44px, 14px / 500, muted; the selected tab turns ink with a 2px ink underline overlapping the hairline.

### Links List
Column heads in 12.5px faint over a hairline. Each row: the code in Geist Mono (underline on hover, 4px offset), the destination below in 13.5px muted with the host in Ink Two / 500, right-aligned tabular clicks (count in ink 550) and relative time, and a hover copy icon. Rows hover to Wash; the newest row flashes Hover grey once over 2.4s. Loading shows three skeleton rows; empty states are a bold ink line over a muted line.

### Result (signature)
After a shorten, a hairline, then a 13px muted status line with a 6px green dot, the short URL in the Result style (code underlines on hover, 2px thick, 5px offset), the secondary copy button already in its green "copied" state, and "→ original" in 13.5px muted beneath. It enters with a 6px rise over 0.6s on the `cubic-bezier(.16,1,.3,1)` ease.

## Do's and Don'ts

### Do:
- **Do** keep the page white and separate sections with 1px hairlines (line).
- **Do** use Ink for primary actions and focus; keep green to the copied state and red to errors.
- **Do** set short codes and URLs in Geist Mono, and counts and times in tabular figures.
- **Do** tighten tracking as type grows, per the Tight Tracking Rule.
- **Do** keep every control 44px tall with an 8px radius.
- **Do** honor `prefers-reduced-motion` by disabling all animation and transitions.

### Don't:
- **Don't** introduce a brand hue, a tinted ground, or blue actions.
- **Don't** box sections in cards or add panel shadows; the focus halo is the only shadow.
- **Don't** use green for anything but a completed copy.
- **Don't** swap Geist for a system face; it is the user's chosen Vercel-bar typeface.
- **Don't** add a marketing hero or feature tour.

## Dark Mode

Defaults to the OS setting; the moon/sun button in the header switches it and the choice is saved in `localStorage` (`theme`). An inline script in `<head>` sets `data-theme` on `<html>` before first paint, so there is no flash. Same tokens, swapped values in one `:root[data-theme=dark]` block:

| Token | Light | Dark |
|---|---|---|
| `--bg` | #FFFFFF | #1A1A1A |
| `--ink` / `--on-ink` | #0A0A0A / #FFFFFF | #EDEDED / #1A1A1A |
| `--ink-2` | #333333 | #C9C9C9 |
| `--muted` / `--faint` | #666666 / #737373 | #A1A1A1 / #8F8F8F |
| `--line` / `--line-strong` / `--line-hover` | #EAEAEA / #D4D4D4 / #A3A3A3 | #2E2E2E / #424242 / #5E5E5E |
| `--wash` / `--hover` | #FAFAFA / #F2F2F2 | #202020 / #2A2A2A |
| `--host` | #8F8F8F | #7A7A7A |
| `--halo` | rgba(10,10,10,.08) | rgba(237,237,237,.12) |
| `--err` | #C4161C | #FF6166 |
| `--ok` | #0A7A3D | #0A7A3D (unchanged: white text on it stays ≥4.5:1) |

The dark ground is #1A1A1A, not pure black: pure black against near-white text glares and smears. The primary button inverts (light button, dark text). The logo mark and favicon invert with it. Never hard-code a colour in a component; add a token with both values.

## Translucent Buttons

Buttons are tinted, not filled: background and border are mixed from `--ink` with `color-mix(in srgb, var(--ink) N%, transparent)`, plus a 1px inset top sheen (`--sheen`: rgba(255,255,255,.6) light, .06 dark).

| Button | Background | Border | Hover |
|---|---|---|---|
| Primary | ink 12% | ink 22% | ink 18% / 30% |
| Secondary | ink 5% | ink 14% | ink 10% |
| Copied state | `--ok-ink` 14% | `--ok-ink` 40% | text `--ok-ink` (#0A7A3D light, #4CC38A dark) |

No `backdrop-filter`: the page is flat, so there is nothing behind a button to blur.
