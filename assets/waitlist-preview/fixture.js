(() => {
  const nativeFocus = HTMLElement.prototype.focus;
  HTMLElement.prototype.focus = function () { nativeFocus.call(this, { preventScroll: true }); };
  const params = new URLSearchParams(location.search);
  document.documentElement.lang = params.get('lang') || 'en';
  const reduced = params.get('motion') === 'reduce';
  if (reduced) {
    const originalMatchMedia = window.matchMedia.bind(window);
    window.matchMedia = query => query.includes('prefers-reduced-motion') ? { matches: query.includes(': reduce'), addEventListener() {}, removeEventListener() {} } : originalMatchMedia(query);
    const style = document.createElement('style');
    style.textContent = '*, *::before, *::after { animation: none !important; transition: none !important; }';
    document.head.append(style);
  }
  let outcome = 'success';
  window.fetch = async () => {
    await new Promise(resolve => setTimeout(resolve, 400));
    return { ok: outcome === 'success', status: outcome === 'success' ? 200 : 503, json: async () => outcome === 'success' ? { ok: true } : { ok: false } };
  };
  function replay() {
    document.getElementById('launchEdit').click();
    document.getElementById('launchEmail').value = 'hello@example.com';
    document.getElementById('launchForm').requestSubmit();
  }
  window.addEventListener('message', event => {
    if (event.origin !== location.origin || event.source !== parent) return;
    if (event.data === 'replay' || event.data === 'error') { outcome = event.data === 'error' ? 'error' : 'success'; replay(); }
  });
  window.addEventListener('load', () => { if (!params.has('form')) replay(); });
})();
