(() => {
  const section = document.querySelector('.home-story');
  if (!section) return;
  const copy = {
    en: { yourDay: 'Your day', oneAction: 'One small action', dayDone: 'Done for today', another: 'Try another opal', minutes: '15 min', title: 'A day with Nivo.', link: 'See how it works ↓', goal: 'Choose a goal', goalBody: 'Pick something you’d love to do, like playing your first song on guitar.', log: 'Log a little practice', logBody: 'Play one chord or practice for 15 minutes. Log one action from Home.', keep: 'See your progress', keepBody: 'Nivo leaves a footprint when you log an action and lets you know when you’re done for today. Finish the whole goal to collect its opal.' },
    zh: { yourDay: '你的一天', oneAction: '一个小行动', dayDone: '今天就到这里', another: '换一颗欧泊', minutes: '15 分钟', title: '和 Nivo 一起度过的一天', link: '看看怎么用 ↓', goal: '选一个目标', goalBody: '从你想做的事开始，比如学会用吉他弹一首歌。', log: '记下今天的练习', logBody: '弹一个和弦，或练十五分钟，都可以在首页记下一个行动。', keep: '看看你的进度', keepBody: '记下行动后，Nivo 会留下一个脚印，并在今天的行动都记好时告诉你。完成整个目标，就能收藏欧泊。' },
  };
  const lang = document.documentElement.lang.startsWith('zh') ? 'zh' : 'en';
  const t = key => copy[lang][key];
  for (const element of document.querySelectorAll('[data-story-copy]')) {
    element.textContent = t(element.dataset.storyCopy);
  }

  const gemButton = section.querySelector('.story-gem-button');
  const gem = gemButton.querySelector('[data-app-opal]');
  let variation = 0;
  gemButton.addEventListener('click', () => {
    variation += 1;
    gem.dispatchEvent(new CustomEvent('gem-variation', { detail: variation }));
    gem.style.setProperty('--gem-hue', (variation * 89 % 360) + 'deg');
  });

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const poses = [
    ['translateY(6px) rotate(-5deg)', 'translateY(-3px) rotate(2deg)', 'none'],
    ['translateY(8px) rotate(-7deg)', 'translateY(-2px) rotate(-2deg)', 'rotate(-3deg)'],
    ['translateY(7px) rotate(-14deg) scale(.93)', 'translateY(-3px) rotate(-4deg)', 'none'],
  ];
  const art = [...section.querySelectorAll('.story-illustration > *')];
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      if (!reduced.matches) {
        const index = art.indexOf(entry.target);
        entry.target.animate(poses[index].map(transform => ({ transform })), {
          duration: 780, delay: index * 75, easing: 'ease-in-out',
        });
      }
    }
  }, { threshold: .35 });
  for (const element of art) observer.observe(element);
  reduced.addEventListener('change', () => {
    if (reduced.matches) {
      for (const element of art) element.getAnimations().forEach(animation => animation.cancel());
    }
  });
})();
