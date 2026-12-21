# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

People with something they keep meaning to start (play a first song on guitar, run a first 5K) who want a small daily nudge on their iPhone rather than a strict tracker. They arrive at nivolo.app before the app is in the App Store, so the only action open to them is joining the launch list.

## Product Purpose

Nivolo is an iPhone app that breaks a goal into steps and gives you one small action a day. Nivo, a penguin, keeps you company: he leaves a footprint when you log an action and tells you when you are done for today. nivolo.app is the marketing site for the app (not a web version of it). Success for the site is a visitor understanding what the app does on the first screen and joining the launch list.

## Positioning

Big goal, small daily step. The page must leave a visitor believing that Nivolo turns a goal into one small action a day (confirmed by Jack, 2026-12-08). The gentle side (rest days, streak freezes), the free and private side, and the collecting side support that message; they do not lead.

## Operating Context

- Static HTML/CSS/JS, served by a Cloudflare Worker that also runs the launch waitlist.
- The app is not in the App Store yet; store buttons lead to the launch list.
- Real app screenshots are captured from the current build into `assets/screens/` and republished by the app's own tooling. Their file names and `?v=` hashes must keep working.

## Capabilities and Constraints

- Site copy must match the shipped app. Prices, limits and privacy statements are facts, not copy to improve: Free is $0 with unlimited goals, steps and actions, streaks, rest days, a weekly freeze, Krill, goal gems, the shop, widgets and reminders. Plus is $7.99 a month or $49.99 a year with a 7-day trial for eligible customers as confirmed by the App Store. Benefits include chat with Coach, Critic or Thinker (40 messages a day), AI plan drafts and weekly insights, Deep-Sea Nivo and app icon, double Krill, a streak freeze every day. Free AI includes two goal sessions per installation and three Gentle messages per day in supported regions. The next iPhone update adds one free smaller action suggestion per installation each week, resetting Monday at 00:00 UTC. Plus shares 30 daily draft requests across goals, reminder times and smaller actions. Keep the four-week comparison, coaching preferences, smaller actions, monthly island charms and permanent use of Krill purchases labelled as upcoming until the native iPhone release.
- No analytics and no third-party font or script hosts: the privacy promise forbids them.
- The homepage copy is translated in the browser through `data-*-copy` attributes (`?lang=zh`); every line on the homepage has a Simplified Chinese version that follows the app's own wording.
- Every page carries the launch-list action; the waitlist form lives on `launch.html`.

## Brand Commitments

- Name Nivolo, mascot Nivo the penguin, motto "paulatim" (little by little), currency Krill.
- The site has no mascot collection page: Jack first moved it off the homepage, then took it off the site (2026-12-08). The homepage is about the app; Nivo's looks appear only as the look he wears in the hero and on the launch page.
- Reference products for the level of craft: Notion, Opal, Headspace and Duolingo (Jack, 2026-12-08). The homepage took Opal's dark ground as a starting point but must not read as a copy of Opal's site.
- The homepage should feel a little mysterious, something to find out about, while still giving the key facts. A first version built around many phone screenshots read as "info" and was dropped; three sparser ideas read as too little (Jack, 2026-12-08).
- The gem a finished goal leaves behind is called a gem, never an opal.
- Corners use `corner-shape: superellipse(2)`; phone screenshots sit in the `.phone` frame.

## Evidence on Hand

- Real app screens in `assets/screens/current-*.webp`.
- The app's own art: gem artwork drawn by `assets/app-opals.js`, the eight Krill in `assets/krill-*.webp`, the footprint and streak flame shapes, Nivo icons in `assets/icons/`, the animated Nivo in `assets/nivo.js`.
- No testimonials, press, download counts or ratings exist. Do not invent them.

## Product Principles

1. Show what the app gives you, using the app's own things, before anything collectible.
2. Say only what the shipped app does.
3. One action per page: join the launch list.
4. Gentle, never guilt: nothing on the page should scold.
