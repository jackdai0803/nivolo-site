---
name: Nivolo site
description: Marketing site for the Nivolo iPhone app. The homepage is a black page where the app's own things glow: Nivo, footprints, Krill, the streak flame, gems.
colors:
  bg: "#050506"
  bg-1: "#0C0C10"
  bg-2: "#15151B"
  bg-hover: "#1D1D25"
  line: "rgba(255, 255, 255, .10)"
  line-2: "rgba(255, 255, 255, .18)"
  text: "#F4F4F6"
  text-2: "#A8A8B4"
  text-3: "#7F7F8C"
  unlit: "#33333B"
  amber: "#FFB04A"
  action: "#FFB648"
  action-hover: "#FFC468"
  on-action: "#1E1000"
  footprint: "#F2B64F"
  footprint-line: "#A56A1D"
  ice: "#8FD3FF"
  moon: "#CFE0FF"
  mint: "#9BFFD3"
typography:
  display:
    fontFamily: "Inter Tight, Inter, Inter Fallback, system-ui, sans-serif"
    fontSize: "clamp(2.3rem, 6.6vw, 5.25rem)"
    fontWeight: 700
    lineHeight: 1.01
    letterSpacing: "-0.034em"
  section:
    fontFamily: "Inter Tight, Inter, Inter Fallback, system-ui, sans-serif"
    fontSize: "clamp(2rem, 4.3vw, 3.4rem)"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.034em"
  statement:
    fontFamily: "Inter Tight, Inter, Inter Fallback, system-ui, sans-serif"
    fontSize: "clamp(1.6rem, 3.7vw, 3rem)"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.028em"
  item-title:
    fontFamily: "Inter Tight, Inter, Inter Fallback, system-ui, sans-serif"
    fontSize: "1.3rem"
    fontWeight: 650
    lineHeight: 1.2
    letterSpacing: "-0.016em"
  body:
    fontFamily: "Inter, Inter Fallback, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  fine:
    fontFamily: "Inter, Inter Fallback, system-ui, sans-serif"
    fontSize: ".84rem"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  control: "14px"
  button: "18px"
  menu: "22px"
  dialog: "28px"
  plan: "36px"
spacing:
  wrap: "min(1120px, 100% - 48px)"
  section: "clamp(80px, 13svh, 150px)"
  column-gap: "clamp(40px, 7vw, 112px)"
components:
  button-primary:
    backgroundColor: "{colors.action}"
    textColor: "{colors.on-action}"
    rounded: "{rounded.button}"
    height: "52px"
    padding: "0 26px"
  button-ghost:
    backgroundColor: "{colors.bg-2}"
    textColor: "{colors.text}"
    rounded: "{rounded.button}"
    height: "52px"
  button-deep:
    backgroundColor: "rgba(143, 211, 255, .14)"
    textColor: "#EEF8FF"
    rounded: "{rounded.button}"
    height: "52px"
  walk-button:
    backgroundColor: "{colors.bg-2}"
    textColor: "{colors.text}"
    size: "46px"
---

# Design System: Nivolo site

## Overview

The whole site is night. A near-black page, and on it the things the app gives you, each lit by its own colour: Nivo with a soft light behind him, amber footprints, the eight kinds of Krill, the streak flame, the gems on a shelf. It should feel like something to find out about, not a feature list, while still stating the key facts plainly (what the app does, what is free, what is private, what it costs). One action: join the launch list.

The look is Nivolo's own. Opal's site was a reference for the level of craft and for the dark ground only: no hero gem, no white pill buttons, and the accent is the amber of Nivo's footprint (Jack, 2026-12-08). Gems are called gems, never opals.

Files. `assets/night.css` is the shared system and every page loads it: the tokens (the custom properties at the top), reset, type, buttons, top bar, footer, Nivo's light, the phone frame (`.device > .phone`), the fold list and the contact section. Each page then adds one stylesheet of its own:

- `index.html`: `assets/home-night.css` and `assets/home-night.js` (plus `assets/app-opals.css`, which belongs to the app's gem renderer).
- `launch.html`, `support.html`, `privacy.html`, `404.html`: `assets/pages-night.css`. `.sheet` is the reading column for support and privacy, `.launch` the launch-list card, `.lost` the not-found page.
- The Collection page is off the site (Jack, 2026-12-08): `collection.html` and every link to it are gone, and the `/collection` and `/founders` addresses redirect to the homepage (`RETIRED_PATHS` in `worker/index.js`). Its stylesheets (`collection-night.css`, `collection-looks.css`, `mythic-edition.css`, `flower-edition.css`, `icon-pop.css`), gallery scripts and art stay in `assets/`, unlinked, so the commit that removed the page can be reverted to bring it back.

No page loads the earlier white system any more. `styles.css` and `assets/launch-success.css` stay in the repo only because the old review fixtures in `assets/waitlist-preview/` still load them.

If the Collection comes back: the painted scenes are the colour, the page stays black around them, and the small line above a gallery heading ("The Mythic Edition") is the edition's name, not a decorative eyebrow. Check the output of `tools/build-collection-chapters.mjs` before keeping it: it writes older `?v=` values for some icons than the page carried.

## Colors

Black ground, grey text in three steps, and one accent. Every other colour on the page belongs to a thing from the app and appears only on that thing.

### Accent

- **action** (`#FFB648`, hover `#FFC468`, label `#1E1000`): every "Join the launch list" button and the contact dialog's copy button. Nothing else is a filled amber shape.
- **amber** (`#FFB04A`): text selection and the lit dashes of the step counter.

### Neutral

- **bg**: page ground. **bg-1**: menus and the dialog. **bg-2**: quiet controls (the log button, walk buttons, ghost button); **bg-hover** on hover.
- **text**: headings and strong text. **text-2**: body copy and links. **text-3**: fine print and captions. **line** and **line-2**: rules and control borders. **unlit**: a step not reached yet.

### Things from the app

- **footprint** and **footprint-line**: Nivo's footprint, exactly as the app draws it (`src/assets/footprint.svg` in the app). The same pair fills the bell, chat and plan glyphs in the Free plan's list.
- **Flame**: the app's streak flame gradient (`#ffb64d` → `#fc8a3d` → `#e9643c`, core `#fff0b4`). **ice** and the ice gradient (`#B4ECFA` → `#5DB8E3` → `#2A74AC`): a Streak Freeze, and everything inside the Olympus plan.
- **moon**: the light behind Nivo and the footprint of today's step.
- Each Krill carries its own glow colour, set inline as `--glow`.

### Named Rules

- **One amber button.** If a filled amber shape is in view, it is the launch-list action.
- **A glow belongs to a thing.** Light sits behind Nivo, a Krill, a flame or a gem. Never behind a heading, a card or empty space.
- **Blue means Olympus or a freeze.** The Olympus plan is the only panel with a ground of its own (deep-sea navy).

## Typography

Inter for reading and Inter Tight for display, both self-hosted (no third-party font hosts: the privacy promise forbids them). Display is bold with tight tracking; reading text is regular at about 17px. Headings use `text-wrap: balance`, paragraphs `text-wrap: pretty`.

### Hierarchy

- **display**: the one h1.
- **section**: every section's h2. The contact heading is smaller, `clamp(1.5rem, 2.6vw, 2rem)`.
- **statement**: the five-minutes sentence.
- **item-title**: plan names, fact headings, the goal name. FAQ questions are 1.125rem semibold.
- **body**, **fine**: paragraph text, and notes under things. The Free price is the largest text on the page after the h1: `clamp(5rem, 9.5vw, 7.75rem)`.

### Named Rules

- **No eyebrows.** Sections open with their heading.

## Layout

Sections are `.row` (text beside art, two equal columns; `.row--flip` puts the art first) or `.mid` (centred), each with `{spacing.section}` above and below inside `{spacing.wrap}`. Order: hero, the five-minutes trail, how it works, Krill, room for real life, gems, talk with Nivo, private by design (with the phone), three facts, pricing, FAQ, contact, the closing call, footer.

The hero fills the first screen: Nivo, the h1, one line, the action, and at the very bottom which look he is wearing.

At 860px and below rows become one column, the top bar's links move into a menu (`.phone-menu`), and the plans stack. At 380px and below the wordmark hides and the face mark stays.

## Elevation & Depth

No card shadows. Depth is light: a blurred glow behind a thing, the phone's drop shadow, and each gem's reflection on the shelf line. A fixed grain layer over the page (`body::before`) keeps the glows from banding on black.

## Shapes

Corners use `corner-shape: superellipse(2)` on everything (set on `*` in `night.css`). True circles (day rings, walk buttons, glows, dots) opt into `corner-shape: round`. Radii: `{rounded.control}` to `{rounded.plan}`.

## Components

### Buttons

- **button-primary** (`.btn`): the launch-list action, with `data-store` so `assets/store.js` can turn it into the App Store link. `.btn--sm` in the top bar.
- **button-deep** (`.btn--deep`): the same action inside the Olympus plan.
- **button-ghost** (`.btn--ghost`): "Email us".
- **Text link** (`.link`): underlined in `line-2`, brightens on hover.

### Nivo

`<span class="site-nivo" data-nivo>` is drawn by `assets/nivo.js`. In the hero (`data-nivo-cycle`) he changes look every few seconds; `home-night.js` copies the look's id to `#mascot[data-look]` so the light behind him takes that look's colour, and writes its name beside "Nivo is wearing". In the closing section (`data-demo-nivo`) he cheers when the button is hovered or focused.

### The trail

`.say`: thirty footprints, one per day of a month. With motion on, the scene is pinned for 250svh and one footprint lights per step of scroll while the counter runs from "Day 1 · 5 minutes" to "Day 30 · 150 minutes". Without motion it is an ordinary section with all thirty lit.

### The path (how it works)

`.thread`: a sample goal as a path of footprints, not a checklist. Done steps are amber prints, today's is an outlined print with a four-dash counter and the "Log this action" button, later steps are unlit, and the last stop is the goal's gem. Logging stamps today's print amber and answers "Footprint saved. Done for today."; the button becomes "Undo".

### Krill

`.catch`: the eight kinds with the rule for finding each. Art is the app's own (`assets/krill-*.webp`).

### The week

`.week`: seven day rings showing logged days (flame), a rest day (moon), a frozen day (ice flame) and today (unlit). The flame at the top flickers with the same motion as the app's.

### The shelf

`.shelf`: three finished goals and two still dark. Every gem is drawn by the app's renderer, `assets/app-opals.js`, inside a `.step-art--gem` wrapper; `home-night.js` sends it `gem-variation` events to pick a cut and to change it on tap. The sheet of cuts is about 1 MB, so it is requested only when the shelf is within 1200px of the screen.

### The phone

One phone, in the `.phone` frame, that walks through eight real screens with previous and next buttons (`.walk`), the screen's name, "3 of 8" and a one-line caption. Only the first screen loads with the page; the rest carry `data-src` and are fetched when the phone is near.

### Plans

`.plan--free` sits directly on the page with a very large "$0". `.plan--plus` is the one panel: deep-sea navy with slow light rays and Deep-Sea Nivo rising over its top edge. "See everything included" under them opens the full lists.

### Folds, contact, footer

`.fold` is the one disclosure style (FAQ, the data note, the included lists): a rule above, a plus that turns to a cross. The contact section's links open the email chooser built by `assets/contact.js` (`dialog.contact-dialog`, styled here for the dark page).

### Motion

Motion is opt-in: a script in the head adds `html.js` only when reduced motion is off (and `?still=1` is absent, for captures). Without it everything is visible and nothing is pinned. With it: Nivo kindles once on load; the trail is the one pinned scene; list items (`[data-each] > li`) and blocks (`[data-reveal]`) arrive when scrolled to, once; the flame flickers and the Olympus rays turn only while on screen.

## Do's and Don'ts

### Do:

- Keep every `assets/screens/current-*.webp` the app publishes referenced from `index.html`, along with `assets/app-opals.js`, `assets/app-opals.css` and `assets/editorial-concept.js`: the app's screenshot publisher refuses to run otherwise. The two captures the page does not show (`current-achievements`, `current-action-card`) are listed in the structured data's `screenshot` field for this reason.
- Bump `?v=` on a stylesheet or script in every page that loads it whenever it changes (`night.css` is on all five pages), and give each release a new `Nivolo release` marker.
- Give every page the small motion script in its `<head>` that adds the `js` class: `night.css` holds all motion still without it.
- Add a Chinese line to `zhCopy` (or `zhLabels` for `aria-label`s) in `assets/home-night.js` for every new `data-home-copy` or `data-home-label` key. Lines shared with other pages use `data-site-copy` and live in `assets/editorial-concept.js`.
- Use the app's own art for anything the app has: footprint, flame, Krill, gems, Nivo.

### Don't:

- Don't call a gem an opal anywhere a visitor can read it.
- Don't add a second accent colour, white pill buttons, or a glow with nothing in it.
- Don't add more phones: one, walking through the screens.
- Don't add testimonials, ratings, download counts or press: none exist.
- Don't reword prices, limits or the privacy statement; they are facts from the shipped app.
- Don't load fonts, scripts or analytics from another host.
- Don't give an element the classes `step-art` or `collector-pricing`: `assets/editorial-concept.js` attaches the old page's behaviour to them.
