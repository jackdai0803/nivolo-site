(() => {
  const disclosure = document.querySelector('[data-feature-motion]');
  if (!disclosure) return;

  const label = disclosure.querySelector('[data-motion-label]');
  const player = disclosure.querySelector('[data-motion-player]');
  const language = document.documentElement.lang.startsWith('zh') ? 'zh-Hans' : 'en';
  const copy = {
    en: { watch: 'Watch the 9-second demo', hide: 'Hide the demo', title: 'Nivolo product demo' },
    'zh-Hans': { watch: '观看 9 秒演示', hide: '收起演示', title: 'Nivolo 产品演示' },
  };
  const t = key => copy[language][key];

  label.textContent = t('watch');
  disclosure.hidden = false;
  disclosure.addEventListener('toggle', () => {
    label.textContent = t(disclosure.open ? 'hide' : 'watch');
    if (!disclosure.open) {
      player.replaceChildren();
      return;
    }

    const embed = new URL('assets/motion-study/', document.baseURI);
    embed.searchParams.set('embed', '');
    embed.searchParams.set('lang', language);
    const frame = document.createElement('iframe');
    frame.src = embed.href;
    frame.title = t('title');
    player.replaceChildren(frame);
  });
})();
