# nivolo.app site

Static site for nivolo.app, served by Cloudflare (wrangler.jsonc).

## Workflow

- **Publish verified website changes to nivolo.app in the same turn.** Jack has
  authorized this by default, including website edits made during app work.
  Honor explicit requests to preview, compare, or hold a release.
- Review the release diff against the current public baseline and include only
  the intended changes and their required outputs. Give each public release a
  unique `Nivolo release` marker in `index.html`, even for CSS, JS, or asset-only
  changes, so the app screenshot publisher can identify the correct baseline.
  Commit the intended changes straight to `main` and push. Run
  `tools/deploy.sh <commit>` from a clean checkout of that exact pushed commit
  so the public assets, build script, Worker, and config come from the release.
- Preserve the live app captures and gem artwork, or include the verified new
  captures when the change updates them. If the release commit needs that
  capture set reapplied, run `npm run website:publish-screens` from
  `/Users/jackdai/pebble-app` after confirming its manifest is for that set.
  Verify the release marker and the affected pages and assets on public
  nivolo.app before reporting success.
  If production credentials are unavailable, finish verification and the push,
  and report the exact revision still waiting for deployment.
- Bump the `?v=` query on a stylesheet's `<link>` tags in every HTML
  page whenever that stylesheet changes, or visitors keep the cached
  one.
- The phone frames: `assets/iphone16-frame.svg` is the chassis (Xcode
  iPhone 16 Pro Max proportions, screen punched out) and
  `assets/device-iphone16-screen-mask.svg` is the real framebuffer
  contour that clips the screenshot. `.device` and `.phone` in
  `assets/night.css` tie them together; wrap a screenshot in
  `<div class="device"><span class="phone">` to frame it.
- The Collection page is off the site (Jack, 2026-12-08):
  `collection.html` and every link to it are gone, and
  the `/collection` and `/founders` addresses
  redirect to the homepage (`RETIRED_PATHS` in `worker/index.js`).
  The gallery scripts, styles and art stay in `assets/`; Nivo's looks on the
  homepage and launch page share the skins. Do not add the page or links
  to it back unless Jack asks.
- Corners use `corner-shape: superellipse(2)` on all UI, including
  navigation, buttons, pills and badges. Only true circles, illustration
  shapes and particles opt into `corner-shape: round`. The frost canvas
  uses the same fourth-power formula; regenerate the phone chassis with
  `node tools/generate-phone-frame.mjs` after changing its geometry.
