---
name: Nivolo site
description: Product-led marketing site for the Nivolo iPhone app. White page, lagoon-sky stages, real app screens.
colors:
  paper: "#FFFFFF"
  ink: "#10283A"
  text: "#44525C"
  mute: "#5B6973"
  faint: "#B9C6CE"
  line: "#DBE5EB"
  ice: "#EEF5F9"
  sky: "#CDE4F5"
  navy: "#0E2233"
  navy-raised: "#183A51"
  action: "#14709F"
  action-edge: "#0D5378"
  sand: "#F6E7C3"
  done-green: "#0B6A49"
  on-navy-text: "#C9D8E2"
typography:
  display:
    fontFamily: "Inter, Inter Fallback, -apple-system, system-ui, sans-serif"
    fontSize: "clamp(42px, 6.6vw, 88px)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.032em"
  section:
    fontFamily: "Inter, Inter Fallback, -apple-system, system-ui, sans-serif"
    fontSize: "clamp(34px, 4.6vw, 60px)"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.032em"
  tile-title:
    fontFamily: "Inter, Inter Fallback, -apple-system, system-ui, sans-serif"
    fontSize: "clamp(22px, 2.2vw, 28px)"
    fontWeight: 600
    lineHeight: 1.14
    letterSpacing: "-0.024em"
  lead:
    fontFamily: "Inter, Inter Fallback, -apple-system, system-ui, sans-serif"
    fontSize: "clamp(17px, 1.45vw, 20px)"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Inter, Inter Fallback, -apple-system, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.625
  fine:
    fontFamily: "Inter, Inter Fallback, -apple-system, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.43
rounded:
  step-row: "14px"
  card: "clamp(16px, 1.8vw, 24px)"
  tile: "clamp(22px, 2.6vw, 34px)"
  stage: "clamp(24px, 3vw, 40px)"
  pill: "999px"
spacing:
  grid-gap: "clamp(14px, 1.8vw, 22px)"
  tile-pad: "clamp(24px, 3vw, 40px)"
  section: "clamp(72px, 9vw, 128px)"
components:
  button-primary:
    backgroundColor: "{colors.action}"
    textColor: "{colors.paper}"
    height: "52px"
    padding: "0 26px 2px"
  button-quiet:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    height: "52px"
  tab:
    backgroundColor: "rgba(16, 40, 58, .07)"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    height: "44px"
  tab-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  tile-ice:
    backgroundColor: "{colors.ice}"
    rounded: "{rounded.tile}"
    padding: "{spacing.tile-pad}"
  tile-navy:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.on-navy-text}"
    rounded: "{rounded.tile}"
---

# Design System: Nivolo site

## Overview

The site sells the app by showing it. A white page carries real app screens in the iPhone frame, set on stages filled with the app's own painted lagoon sky. The homepage answers one question, "what does this app do for me today?", and has one action: join the launch list. The mascot collection lives on its own page (`collection.html`) and keeps its older, richer styling.

The new system lives in `assets/home.css`, scoped under `.home-v2` (homepage, plus the hero, Krill and closing sections of the collection page). Class prefixes: `hv-` for homepage pieces, `cv-` for collection-page pieces. Tokens are the `--h-*` custom properties at the top of that file. Pricing, FAQ, contact, nav and footer still come from `styles.css` and `assets/editorial-concept.css`.

Support, privacy, launch and 404 pages have not moved to this system yet.

## Colors

One action colour, borrowed from the app's own buttons. Everything else is ink on white, with two tints and one dark band.

### Primary

- **action**: every "Join the launch list" button, the current step's ring in the ladder, focus outlines. Nothing decorative uses it.
- **action-edge**: the 3px inset bottom edge that gives the button its pressed-key look.

### Neutral

- **paper**: page ground. **ink**: headings and strong UI text. **text**: body. **mute**: captions and fine print (4.5:1 on paper and on ice). **faint** and **line**: rings, rules, underlines.
- **ice**: the quiet section ground (ladder panel, "Room for real life" band). **sky**: fallback behind the painted stage image.
- **navy**: the rewards band and the privacy tile. Text on it is **on-navy-text**; headings are white.
- **sand**: the rest-day tile only.
- **done-green**: the "Footprint saved" status line only.

### Named Rules

- **One blue.** If something is blue, it is the launch-list action or the step you are on.
- **Heading colour is scoped.** `--h-ink` is applied to headings inside the new sections only, so the pricing cards keep their own heading colours.

## Typography

Inter, self-hosted, for everything. No third-party font hosts (the privacy promise forbids them). Display sizes are bold with tight tracking; reading text is regular weight at 16 to 20px. Headings use `text-wrap: balance`.

### Hierarchy

- **display**: the one h1 per page.
- **section**: each section's h2. The five-minutes statement uses the same family at `clamp(30px, 4.5vw, 62px)`.
- **tile-title**: tile and "today" card headings. Column headings under the ladder are 20px/26px.
- **lead**, **body**, **fine**: one-line section intros, paragraph text, notes under buttons.

### Named Rules

- **No eyebrows.** New sections open with their heading. Small labels appear only inside the ladder cards, where they name a field.

## Layout

Sections are `.hv-section` with `{spacing.section}` top and bottom inside the site's `.wrap`. The hero copy is centred, max 1080px; the stage under it is max 1240px. "Room for real life" is a 12-column bento: rest tile 7, privacy tile 5, chat tile 7, facts 5.

Breakpoints: at 900px and below the ladder, columns, bento and rewards head stack to one column. At 640px and below the hero shows one phone (Home), tile phones become a clipped 300px block with a centred 230px phone, and the nav uses the existing phone menu.

## Elevation & Depth

Flat. Depth comes from the phone frame and from stages with a full-bleed image, not from card shadows. The only shadows are the button's inset edge and a soft one under the cropped action-card screenshot.

## Shapes

Corners use `corner-shape: superellipse(2)` site-wide (set in `styles.css`). True circles (step rings, the status check, the goal tabs' pill ends) opt into `corner-shape: round`. Radii step up with size: step row, card, tile, stage.

## Components

### Buttons

- **button-primary** (`.button.hv-cta`): the launch-list action. Blue fill, white 17px semibold label, inset bottom edge. Appears in the hero, the nav, pricing and the closing section.
- **button-quiet** (`.hv-log` once logged): white with a 1.5px line; used for "Undo".
- **Text link** (`.hv-link`): ink, underlined in `faint`, darkens on hover; 44px tall.

### Phone and stage

Real screenshots sit in `<span class="phone">` (frame and mask from `styles.css`). `.hv-stage` is a rounded panel filled with `assets/painted-homes/classic.webp` holding up to three phones with captions beneath. `.hv-peek` is a phone that rises out of a tile's edge and is clipped by it. `.hv-entry` is a 2:1 cropped window onto one screenshot, positioned with `--crop`.

### Goal ladder (signature)

`[data-ladder]` in "How it works": three goal tabs (`aria-pressed`), a goal card, a steps card and a today card. Picking a goal swaps its steps and today's action; "Log this action" answers "Footprint saved" and turns into "Undo". Sample goals and wording live in `assets/home.js`.

### Tiles

`.hv-tile` with a ground per message: sand for rest days, navy for privacy, ice for chat. Text takes at most the width left beside the phone.

### Rewards band

`.hv-rewards.midnight-chapter`: navy, white headings, the app's opal (`[data-app-opal]`, tap to see another cut), two phones rising from the bottom edge, then the collection teaser with a link to `/collection`. The nav turns dark while it overlaps this band.

### Motion

Two moments, both off under `prefers-reduced-motion`: the hero phones rise once on load (900ms, staggered 90ms), and the five-minutes sentence inks in as it scrolls into view (`animation-timeline: view()`, with the full-ink text as the fallback where that is unsupported).

## Do's and Don'ts

### Do:

- Show a real app screen wherever a claim is made.
- Keep the launch-list button the only filled blue element in view.
- Keep every `assets/screens/current-*.webp` referenced from `index.html`; the app's screenshot publisher checks for them.
- Bump `?v=` on `home.css` and `home.js` in both pages whenever they change.
- Add a Chinese line to `zhCopy` in `assets/home.js` for every new `data-home-copy` key.

### Don't:

- Don't put collection chapters, edition art or the animated Nivo back on the homepage; link to the Collection page.
- Don't add testimonials, ratings, download counts or press: none exist.
- Don't reword prices, limits or the privacy statement; they are facts from the shipped app.
- Don't load fonts, scripts or analytics from another host.
