const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RETIRED_PATHS = new Set(["/collection", "/collection/", "/collection.html", "/founders", "/founders/", "/founders.html"]);
const PAGE_ALIASES = new Map([
  ["/index", "/"], ["/index/", "/"], ["/index.html", "/"],
  ["/launch.html", "/launch"], ["/launch/", "/launch"],
  ["/support.html", "/support"], ["/support/", "/support"],
  ["/privacy.html", "/privacy"], ["/privacy/", "/privacy"],
]);
const WELCOME_TEXT = `Hi there,

Thanks for joining the Nivolo launch list! Nivolo is a habit app with a penguin buddy named Nivo, and we're still building it. We'll let you know as soon as it's ready to try.

Quick question: how did you hear about Nivolo? And what's one habit you're hoping to stick with? Just hit reply, we read every message.

Thanks,
The Nivolo team`;
const OFFLINE_PAGE = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Nivolo — Back soon</title>
<style>html{color-scheme:light}body{margin:0;min-height:100svh;display:grid;place-items:center;background:#f2f1ee;color:#163c2e;font-family:system-ui,-apple-system,sans-serif}main{max-width:480px;padding:40px 24px;text-align:center}p{font-size:16px;line-height:1.6;color:#526258}h1{margin:24px 0 16px;font-size:clamp(32px,7vw,48px);letter-spacing:-.045em;line-height:1.12}.brand{font-size:18px;font-weight:800;letter-spacing:-.04em;color:#163c2e}</style></head>
<body><main><p class="brand">Nivolo</p><h1>We'll be back soon.</h1><p>We're making a few changes.<br>Thanks for stopping by.</p></main></body></html>`;

function offlineResponse(request) {
  const api = new URL(request.url).pathname.startsWith("/api/");
  return new Response(request.method === "HEAD" ? null : api ? JSON.stringify({ error: "site_temporarily_offline" }) : OFFLINE_PAGE, {
    status: 503,
    headers: {
      "Content-Type": api ? "application/json; charset=utf-8" : "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "Retry-After": "3600",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
  },
});

const redirectToForm = (request, state) => {
  const url = new URL("/launch", request.url);
  url.searchParams.set(state === "joined" ? "joined" : "error", state === "joined" ? "1" : state);
  return Response.redirect(url, 303);
};

const wantsJson = (request) => {
  const contentType = request.headers.get("Content-Type") || "";
  return contentType.includes("application/json") || (request.headers.get("Accept") || "").includes("application/json");
};

const parseBody = async (request) => {
  const contentType = request.headers.get("Content-Type") || "";
  if (contentType.includes("application/json")) return request.json();
  if (contentType.includes("application/x-www-form-urlencoded") || contentType.includes("multipart/form-data")) {
    return Object.fromEntries(await request.formData());
  }
  throw new Error("unsupported_content_type");
};

const emailKey = async (email) => {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(email));
  const base64 = btoa(String.fromCharCode(...new Uint8Array(bytes)));
  return `signup:${base64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "")}`;
};

const notifyOwner = async (env, email, joinedAt) => {
  if (!env.NOTIFY_SIGNUP) return;
  await env.NOTIFY_SIGNUP.send({
    from: { email: "support@nivolo.app", name: "Nivolo launch list" },
    to: "jackdai259@gmail.com",
    subject: "New Nivolo launch signup",
    text: `A visitor joined the Nivolo launch list.\n\nEmail: ${email}\nJoined: ${joinedAt}\n`,
  });
};

async function sendWelcome(env, email, key) {
  if (!env.WELCOME_EMAIL) return;
  const welcomeKey = key.replace("signup:", "welcome:");
  if (await env.LAUNCH_SIGNUPS.get(welcomeKey)) return;
  await env.WELCOME_EMAIL.send({
    from: { email: "support@nivolo.app", name: "Nivolo Support" },
    replyTo: "support@nivolo.app",
    to: email,
    subject: "Welcome to Nivolo 🐧",
    text: WELCOME_TEXT,
  });
  await env.LAUNCH_SIGNUPS.put(welcomeKey, new Date().toISOString());
}

async function handleLaunchSignup(request, env, ctx) {
  const useJson = wantsJson(request);
  const ip = request.headers.get("CF-Connecting-IP") || "local";
  if (env.SIGNUP_LIMITER) {
    const { success } = await env.SIGNUP_LIMITER.limit({ key: ip });
    if (!success) return useJson ? json({ ok: false, error: "rate_limited" }, 429) : redirectToForm(request, "busy");
  }

  let body;
  try {
    body = await parseBody(request);
  } catch {
    return useJson ? json({ ok: false, error: "invalid_request" }, 400) : redirectToForm(request, "invalid");
  }

  // Quietly accept the hidden honeypot field so bots cannot learn how to
  // work around it, but do not save or notify for that submission.
  if (String(body.company || "").trim()) {
    return useJson ? json({ ok: true }) : redirectToForm(request, "joined");
  }

  const started = Number(body.started);
  if (!Number.isFinite(started) || Date.now() - started < 2000) {
    return useJson ? json({ ok: false, error: "too_fast" }, 400) : redirectToForm(request, "invalid");
  }

  const email = String(body.email || "").trim().toLowerCase();
  if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    return useJson ? json({ ok: false, error: "invalid_email" }, 400) : redirectToForm(request, "invalid");
  }

  const rateKey = `rate:${ip}:${Math.floor(Date.now() / 3600000)}`;
  const count = Number(await env.LAUNCH_SIGNUPS.get(rateKey) || "0");
  if (count >= 3) {
    return useJson ? json({ ok: false, error: "rate_limited" }, 429) : redirectToForm(request, "busy");
  }
  await env.LAUNCH_SIGNUPS.put(rateKey, String(count + 1), { expirationTtl: 7200 });

  const key = await emailKey(email);
  const existing = await env.LAUNCH_SIGNUPS.get(key);
  if (existing) {
    return useJson ? json({ ok: true, alreadyJoined: true }) : redirectToForm(request, "joined");
  }

  const joinedAt = new Date().toISOString();
  await env.LAUNCH_SIGNUPS.put(key, JSON.stringify({ email, joinedAt, source: "nivolo.app" }));
  ctx.waitUntil((async () => {
    await notifyOwner(env, email, joinedAt).catch(e => console.error("notify_failed", e?.code, e?.message));
    await sendWelcome(env, email, key).catch(e => console.error("welcome_failed", e?.code, e?.message));
  })());

  return useJson ? json({ ok: true }) : redirectToForm(request, "joined");
}

// Fingerprinted files (any URL with ?v=) change their URL whenever they change, so browsers may keep them
// for a year. Every page asset is referenced with ?v= (the first 12 hex digits of its SHA-256, or a dated tag):
// give a changed file a new ?v= everywhere it is referenced, including ES-module imports, or visitors keep the old one.
// Pages, sitemap.xml, robots.txt and the manifest keep the asset service's max-age=0, must-revalidate.
const IMMUTABLE = "public, max-age=31536000, immutable";
// Enforced: the browser blocks anything the policy does not allow (it ran report-only first with no
// violations on any page). A new third-party file, inline script or inline event handler needs a policy
// change here first, or it will not load. The hash is the one inline script every page
// carries (the prefers-reduced-motion / ?still=1 class toggle); change it if that script changes.
// No report-uri: collecting reports from visitors would be data collection the privacy policy rules out.
// HSTS stays without includeSubDomains/preload until every subdomain is confirmed HTTPS-only.
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'sha256-Acy29Q39QGW7rm8OEIRLCX8Zu9JNZGQlVfqa6IwZc9w='",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");
const SECURITY_HEADERS = {
  "Strict-Transport-Security": "max-age=31536000",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "DENY",
};

function withSiteHeaders(response, url) {
  // Redirects and asset responses have immutable headers; copy before changing them.
  const result = new Response(response.body, response);
  for (const [name, value] of Object.entries(SECURITY_HEADERS)) result.headers.set(name, value);
  const type = result.headers.get("Content-Type") || "";
  const html = /^text\/html\b/i.test(type);
  if (html && !/charset=/i.test(type)) result.headers.set("Content-Type", "text/html; charset=utf-8");
  if (html) result.headers.set("Content-Security-Policy", CSP);
  if (!html && url.searchParams.has("v") && !url.pathname.startsWith("/api/") && (result.status === 200 || result.status === 304)) {
    result.headers.set("Cache-Control", IMMUTABLE);
  }
  return result;
}

export default {
  async fetch(request, env, ctx) {
    return withSiteHeaders(await handle(request, env, ctx), new URL(request.url));
  },
};

async function handle(request, env, ctx) {
    if (env.SITE_OFFLINE === "true") return offlineResponse(request);
    const url = new URL(request.url);
    // Consolidate the public aliases without redirecting local/private previews.
    // 308 preserves the method and body if a form is submitted on the www host.
    const redirectHost = ["nivolo.app", "www.nivolo.app"].includes(url.hostname)
      && (url.hostname !== "nivolo.app" || url.protocol !== "https:");
    const canonicalPath = PAGE_ALIASES.get(url.pathname);
    if (redirectHost) {
      url.hostname = "nivolo.app";
      url.protocol = "https:";
    }
    if (canonicalPath) url.pathname = canonicalPath;
    // The asset service otherwise uses temporary 307s for these aliases.
    if (redirectHost || canonicalPath) {
      return Response.redirect(url.href, 308);
    }
    // The Collection page is off the site (2026-12-08). Its addresses, and the older founders ones that
    // pointed into it, go to the homepage. Temporary, so nothing is cached if the page comes back.
    if (RETIRED_PATHS.has(url.pathname)) {
      const destination = new URL("/", url);
      if (url.searchParams.get("lang") === "zh") destination.searchParams.set("lang", "zh");
      return Response.redirect(destination.href, 302);
    }
    if (url.pathname === "/api/early-supporter/status") {
      if (request.method !== "GET") return new Response(null, { status: 405, headers: { Allow: "GET" } });
      try {
        const response = await fetch("https://api.nivolo.app/early-supporter/status", { signal: AbortSignal.timeout(5000) });
        const count = await response.json();
        if (!response.ok || count.limit !== 20 || !Number.isInteger(count.claimed) || count.claimed < 0 || count.claimed > 20) throw new Error("invalid_count");
        return json(count);
      } catch { return json({ error: "count_unavailable" }, 503); }
    }
    if (url.pathname === "/api/launch-alert") {
      if (request.method !== "POST") {
        return new Response("Method Not Allowed", { status: 405, headers: { Allow: "POST" } });
      }
      return handleLaunchSignup(request, env, ctx);
    }
    return env.ASSETS.fetch(request);
}
