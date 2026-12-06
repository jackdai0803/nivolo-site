(() => {
  const section = document.querySelector('.small-impact');
  if (!section) return;
  const copy = {
    en: {
      kicker: 'A LITTLE, OFTEN.', title: 'Small starts. Meaningful progress.',
      body: 'For that thing you keep meaning to start.',
      daily: 'minutes a day', dailyNote: 'A little room to begin.',
      monthly: 'minutes a month', monthlyNote: 'Small steps, adding up.',
      yearly: 'hours a year', yearlyNote: 'For something that matters.',
      basis: 'Imagine setting aside 5 minutes every day. Based on a 30-day month and a 365-day year.',
      summary: 'Five minutes a day adds up to 150 minutes in a 30-day month and over 30 hours in a year.',
    },
    zh: {
      kicker: '每次一点，慢慢积累。', title: '从小小开始，到实在的进步。',
      body: '为那件你一直想开始的事。',
      daily: '分钟，每一天', dailyNote: '留一点时间，迈出第一步。',
      monthly: '分钟，每个月', monthlyNote: '一小步一小步，慢慢积累。',
      yearly: '小时，每一年', yearlyNote: '留给真正重要的事。',
      basis: '想象每天留出 5 分钟。按每月 30 天、每年 365 天计算。',
      summary: '每天五分钟，按每月三十天计算，每月累计一百五十分钟，一年超过三十小时。',
    },
  };
  const t = (key) => copy[document.documentElement.lang.startsWith('zh') ? 'zh' : 'en'][key];
  section.querySelectorAll('[data-impact-copy]').forEach((element) => {
    element.textContent = t(element.dataset.impactCopy);
  });
  // The three figures sit side by side and scroll with the page (no pinned scroll story).
})();
