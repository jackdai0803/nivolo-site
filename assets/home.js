// Homepage: the goal-to-today demo, the opal, and Chinese copy for the
// lines that exist only on this page. Runs before editorial-concept.js so
// the ?lang= choice is set by the time that script reads it.
(() => {
  'use strict';
  const requested = new URLSearchParams(location.search).get('lang');
  if (requested === 'zh' || requested === 'en') document.documentElement.lang = requested;
  const zh = document.documentElement.lang.startsWith('zh');
  const pick = (pair) => pair[zh ? 1 : 0];

  const zhCopy = {
    title: '大目标，每天一小步。',
    lead: 'Nivolo 是一款温柔的 iPhone 习惯应用。把目标拆成几步，今天只做一个小行动。',
    how: '看看怎么用',
    capDay: '你的一天', capAction: '一个小行动', capDone: '今天完成了',
    navHow: '如何使用', navCollection: '收藏',
    howTitle: '从大目标，到今天的一小步。',
    howLead: '把任何目标拆成几步。Nivolo 只显示你正在走的那一步，每天一个行动，就能向前一点。',
    goalLabel: '目标', stepsLabel: '它的步骤', todayLabel: '今天',
    ladderNote: '以上为示例目标。试试这个按钮：在应用里，每次记录后 Nivo 都会留下一个脚印。',
    colGoal: '选一个目标', colGoalBody: '选一件你想做的事，比如用吉他弹出人生第一首歌。',
    colLog: '记录一点练习', colLogBody: '弹一个和弦，或练习 15 分钟。在主屏幕记录一个行动。',
    colKeep: '看见你的进展', colKeepBody: '记录行动后，Nivo 会留下一个脚印，并告诉你今天已经完成。完成整个目标，就能收藏它的欧泊。',
    s1: '每天五分钟，一个月就是 150 分钟。', s2: '一年下来超过 30 小时，', s3: '留给那件你一直想开始的事。',
    basis: '按每月 30 天、每年 365 天计算。',
    restTitle: '错过一天，不一定会断掉连续记录。',
    restBody: '如果错过一天，回来时 Nivolo 会使用一个可用的连续记录冻结，并告诉你它保护了哪一天。',
    privateBody: '你的目标、连续记录、磷虾、宝石和本地个人资料都保存在你的 iPhone 上，不在 Nivolo 账户或用户数据库里。',
    chatTitle: '和 Nivo 聊一聊。',
    chatBody: '在支持的地区，可以免费和“温柔”聊天，每天最多 3 条消息。Plus 还有教练、批评家和思考者，每天 20 条消息。',
    factReminders: '按你的时间提醒', factRemindersBody: '设置每日签到，并为最多六个目标分别设置每周提醒。',
    factLanguages: '14 种语言', factLanguagesBody: '包括 English 和简体中文。设置时选择，之后可随时在设置中切换。',
    factFree: '没有广告', factFreeBody: '核心习惯功能免费，而且没有广告。',
    rewardsTitle: '每完成一个目标，留下一颗欧泊。',
    rewardsLead: '完成整个目标，就能收藏它的欧泊。它会留在你的奖杯架上，并记下完成的日期。',
    opal: '换一颗欧泊',
    teaserTitle: '每一种日子，都有一位 Nivo。',
    teaserBody: '有些造型纪念一个里程碑，有些是你用赚到的磷虾挑选的小珍藏。每一款都有配套的应用图标。',
    teaserLink: '查看全部收藏',
    closeTitle: '你的第一个目标，只要 30 秒。',
    closeNote: '免费 · 无需云端账户',
  };
  if (zh) document.querySelectorAll('[data-home-copy]').forEach((element) => {
    const text = zhCopy[element.dataset.homeCopy];
    if (text) element.textContent = text;
  });

  // ── From goal to today ──
  // Sample goals. Learn guitar and Run a 5K mirror the app's own preview
  // data; the steps around the current one are examples.
  const goals = {
    guitar: {
      name: ['Learn guitar', '学习吉他'],
      why: ['In your words: “Music calms me down after work.”', '你写下的话：“下班后，音乐让我平静下来。”'],
      steps: [
        ['Learn three open chords', '学会三个开放和弦'],
        ['Switch chords in time', '跟上节拍换和弦'],
        ['Play a full song slowly', '慢速弹奏一首完整的歌曲'],
        ['Play it for a friend', '弹给朋友听'],
      ],
      now: 2,
    },
    run: {
      name: ['Run a 5K', '跑完 5 公里'],
      why: ['In your words: “I want to feel strong again.”', '你写下的话：“我想重新找回有力量的感觉。”'],
      steps: [
        ['Walk and jog for 10 minutes', '走跑结合 10 分钟'],
        ['Jog 1 km without stopping', '不停歇慢跑 1 公里'],
        ['Run 3 km', '跑 3 公里'],
        ['Run the full 5K', '跑完整个 5 公里'],
      ],
      now: 1,
    },
    cook: {
      name: ['Cook 20 meals', '做 20 顿饭'],
      why: ['In your words: “Dinner at home, more often.”', '你写下的话：“多在家吃晚饭。”'],
      steps: [['Cook dinner at home', '在家做晚饭']],
      now: 0,
    },
  };
  const words = {
    count: (now, total) => (zh ? `第 ${now} 步，共 ${total} 步` : `Step ${now} of ${total}`),
    done: ['Done', '已完成'],
    log: ['Log this action', '记录这个行动'],
    undo: ['Undo', '撤销'],
    logged: ['Footprint saved', '脚印已保存'],
  };

  const ladder = document.querySelector('[data-ladder]');
  if (ladder) {
    const part = (name) => ladder.querySelector(`[data-ladder-${name}]`);
    const tabs = [...ladder.querySelectorAll('[data-goal]')];
    const today = ladder.querySelector('.hv-today');
    const logged = new Set();
    let current = 'guitar';

    const showLogState = () => {
      const isLogged = logged.has(current);
      today.classList.toggle('is-logged', isLogged);
      part('log').textContent = pick(isLogged ? words.undo : words.log);
      part('status').textContent = isLogged ? pick(words.logged) : '';
    };
    const show = (id) => {
      current = id;
      const goal = goals[id];
      tabs.forEach((tab) => {
        tab.setAttribute('aria-pressed', String(tab.dataset.goal === id));
        if (zh) tab.textContent = goals[tab.dataset.goal].name[1];
      });
      part('name').textContent = pick(goal.name);
      part('why').textContent = pick(goal.why);
      part('steps').replaceChildren(...goal.steps.map((step, index) => {
        const item = document.createElement('li');
        if (index < goal.now) {
          item.className = 'is-done';
          const state = document.createElement('span');
          state.className = 'sr-only';
          state.textContent = `${pick(words.done)}: `;
          const label = document.createElement('span');
          label.append(state, pick(step));
          item.append(label);
        } else {
          if (index === goal.now) {
            item.className = 'is-now';
            item.setAttribute('aria-current', 'step');
          }
          const label = document.createElement('span');
          label.textContent = pick(step);
          item.append(label);
        }
        return item;
      }));
      part('today').textContent = pick(goal.steps[goal.now]);
      part('count').textContent = words.count(goal.now + 1, goal.steps.length);
      showLogState();
    };
    tabs.forEach((tab) => tab.addEventListener('click', () => show(tab.dataset.goal)));
    part('log').addEventListener('click', () => {
      if (logged.has(current)) logged.delete(current);
      else logged.add(current);
      showLogState();
    });
    show(current);
  }

  // ── The opal ──
  // app-opals.js draws the gem and answers gem-variation; this only asks
  // for the next one. Each tap moves far enough round the colour wheel
  // to be seen.
  const opalButton = document.querySelector('[data-opal-button]');
  if (opalButton) {
    let version = 0;
    let hue = 0;
    opalButton.addEventListener('click', () => {
      const gem = opalButton.querySelector('[data-app-opal]');
      if (!gem) return;
      version += 1;
      hue = (hue + 75 + Math.random() * 50) % 360;
      gem.dispatchEvent(new CustomEvent('gem-variation', { detail: version }));
      gem.style.setProperty('--gem-hue', `${hue}deg`);
      gem.style.setProperty('--gem-saturation', String([0.78, 1.08, 0.9][version % 3]));
    });
  }
})();
