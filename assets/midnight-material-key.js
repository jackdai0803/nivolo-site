// Baked Deep-Sea art has a new object URL each session. Embedded materials have
// stable bytes even when the enclosing SVG rig gets a new instance ID.
export function materialKey(href) {
  if (!href || href.startsWith('#')) return null;
  if (href.startsWith('blob:')) return 'baked';
  if (!href.startsWith('data:')) return new URL(href, document.baseURI).pathname.split('/').pop();
  let hash = 2166136261;
  for (let i = 0; i < href.length; i++) hash = Math.imul(hash ^ href.charCodeAt(i), 16777619);
  return (hash >>> 0).toString(36);
}
