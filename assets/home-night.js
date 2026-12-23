// Homepage (the night look): the ?lang= choice, Chinese for the lines that
// exist only on this page, and the page's small demos. Runs before
// contact.js and editorial-concept.js so the language is set by the time
// they read it.
(() => {
  'use strict';
  const root = document.documentElement;
  const requested = new URLSearchParams(location.search).get('lang');
  if (requested === 'zh' || requested === 'en') root.lang = requested;
  const zh = root.lang.startsWith('zh');
  const pick = (pair) => pair[zh ? 1 : 0];
  const still = !root.classList.contains('js');
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const skinsUrl = new URL('nivo-skins.js?v=original-face-20261218', document.currentScript.src).href;

  // Wording follows the app's own Simplified Chinese (磷虾, 脚印, 连续冻结, 宝石).
  const zhCopy = {
    skip: '跳到正文',
    navHow: '如何使用', navGems: '宝石',
    title: '大目标，每天一小步。',
    lead: 'Nivolo 是一款温柔的 iPhone 习惯应用。把目标拆成几步，今天只做一个小行动。',
    how: '看看怎么用',
    wearing: 'Nivo 现在的造型：', wearingShort: '造型：',
    say: '每天五分钟，一个月就是 150 分钟。一年下来超过 30 小时，留给那件你一直想开始的事。',
    basis: '按每月 30 天、每年 365 天计算。',
    howTitle: '从大目标，到今天的一小步。',
    howLead: '把任何目标拆成几步。Nivolo 只显示你正在走的那一步，每天一个行动，就能向前一点。',
    goalName: '学习吉他', goalWhy: '你写下的话：“下班后，音乐让我平静下来。”',
    done: '已完成：',
    step1: '学会三个开放和弦', step2: '跟上节拍换和弦', step3: '慢速弹奏一首完整的歌曲', step4: '弹给朋友听',
    prize: '然后，这个目标的宝石就是你的',
    ladderNote: '以上为示例目标。试试这个按钮：在应用里，每次记录后 Nivo 都会留下一个脚印。',
    krillTitle: '一路上，赚取磷虾。',
    krillLead: '每完成一步得 3 个磷虾，达成里程碑得 10 个，完成整个目标得 50 个。可以在商店里使用。有些磷虾只在特定的时候出现。',
    kAmber: '琥珀', kAmberHow: '每天的小小奖励。',
    kPearl: '珍珠极光', kPearlHow: '大约每 20 天才出现一次。',
    kSunrise: '朝霞飞鱼', kSunriseHow: '凌晨 4 点至早上 8 点之间留下一个脚印。',
    kMoonlit: '月灯鮟鱇鱼', kMoonlitHow: '晚上 10 点至次日凌晨 4 点之间留下一个脚印。',
    kEmber: '余烬寄居蟹', kEmberHow: '连续记录每满 7 天。',
    kGolden: '黄金鹦鹉螺', kGoldenHow: '每第 100 个脚印。',
    kSnow: '冰雪鱿鱼', kSnowHow: '在周六或周日留下一个脚印。',
    kDeep: '深海', kDeepHow: '来自深海的一点微光，Nivolo 奥林匹斯会员专属。',
    krillNote: '在应用里，特别的收获要等你第一次遇见，才会显示出来。',
    restBody: '如果错过一天，回来时 Nivolo 会使用一个可用的连续冻结，并告诉你它保护了哪一天。',
    weekHead: '你的连续记录受到保护。',
    d1: '一', d2: '二', d3: '三', d4: '四', d5: '五', d6: '六', d7: '今天',
    keyRest: '休息日', keyFreeze: '连续冻结', keySample: '示例一周',
    gemsTitle: '每完成一个目标，留下一颗宝石。',
    gemsLead: '完成整个目标，就能收藏它的宝石。它会留在你的奖杯架上，并记下完成的日期。',
    gem1: '学习吉他', gem1Date: '3 月 14 日', gem2: '跑完 5 公里', gem2Date: '6 月 2 日', gem3: '做 20 顿饭', gem3Date: '10 月 13 日',
    gemNext: '你的下一个目标', gemAfter: '再下一个',
    gemsNote: '示例奖杯架。轻点宝石，看看另一款。',
    chatTitle: '和 Nivo 聊一聊。',
    chatBody: '在支持的地区，可以免费和温柔派聊天，每天最多 3 条消息。奥林匹斯会员还有教练派、犀利派和思考派，每天 40 条消息。',
    privateBody: '你的目标、步骤和备注都保存在 iPhone 上，不需要账户或密码。可选的好友功能会把一份简短的公开资料和你的消息保存在我们的服务器上。',
    dataBody: '开启 AI 共享后，Nivo 会收到你为草稿或聊天提交的内容。是否在聊天中附上进行中的目标，由你决定。奥林匹斯会员可自动发送每周活动统计。应用还会用随机 ID 核对早期支持者图标。每项请求的详情见隐私政策。',
    privacyLink: '阅读隐私政策',
    factReminders: '按你的时间提醒', factRemindersBody: '设置每日签到，并为最多六个目标分别设置每周提醒。',
    factLanguages: '15 种语言', factLanguagesBody: '包括 English 和简体中文。设置时选择，之后可随时在设置中切换。',
    factFree: '没有广告', factFreeBody: '核心习惯功能免费，而且没有广告。',
    priceTitle: '免费版，就是完整的习惯应用。',
    priceLead: '每天的习惯，全部免费。奥林匹斯会员再添一点小惊喜。',
    freeSub: '你每天的小伙伴。', forever: '永久免费', freeNote: '核心习惯功能，没有广告。',
    free1: '不限数量的目标、步骤和行动', free2: '连续打卡、休息日和每周一张补签卡', free3: '磷虾、目标宝石和商店', free4: '小组件和提醒',
    freeFoot: '无需订阅。',
    plusSub: '帮你想好下一小步。', perMonth: '/ 月', plusYear: '或 $49.99 / 年，约合每月 $4.17',
    plusNote: '美元 · 最终价格以 App Store 为准', plusLead: '包含免费版的全部功能，另外还有：',
    plus1: '和教练派、犀利派或思考派聊天，每天 40 条消息', plus2: 'AI 计划、提醒时间建议和每周小结', plus3: '深海 Nivo 与应用图标，双倍磷虾', plus4: '每天一张补签卡',
    plusFoot: '符合条件可免费试用 7 天，具体优惠以 App Store 为准。',
    includedTitle: '查看全部包含的内容', includedFree: '免费版还包含', planOlympus: 'Nivolo 奥林匹斯会员', includedPlus: 'Nivolo 奥林匹斯会员还有',
    inc1: '奖杯架和本季回顾，每一季都有', inc2: '永远没有广告',
    inc3: '用磷虾解锁白荷、牡丹和彼岸花', inc4: '用磷虾解锁神话系列造型，每款 900 磷虾',
    freeNextAction: '下次 iPhone 更新后，在支持的地区，每次安装每周可免费获得 1 条小行动建议。',
    nextPlus: '下次 iPhone 更新将为奥林匹斯会员带来',
    nextAction: '请 Nivo 建议一件 2、5 或 10 分钟能做的小事。放到首页前可以先修改。建议也计入每天 30 次的额度。',
    nextWeek: '对比最近四周的脚印。记录满 5 次并开启 AI 共享后，Nivo 可以为你写每周小结。',
    nextNote: '记下聊天偏好，随时可以修改、暂停或删除。',
    nextLooks: '奥林匹斯会员到期后，用磷虾解锁的造型还能继续使用。',
    trialNote: '订阅前可在 App Store 查看试用资格和续订价格。随时可以在 iPhone 设置的「订阅」中取消。',
    faqTitle: '值得知道的事。',
    q1: '需要注册账户吗？',
    a1: '不需要云端账户，也不需要密码。你选择的名字和用户名会在 iPhone 上生成一份本地个人资料。好友功能是可选的：打开后，一份简短的公开资料和你发出的消息会保存在我们的服务器上。',
    q3: '真的免费吗？',
    a3: '是的。免费版可以不限量创建目标、记录行动。没有广告。在支持的地区，每天可以免费跟温柔派聊 3 条消息，每次安装有 2 次免费 AI 规划机会。奥林匹斯会员还提供更多指导、双倍磷虾、深海造型和每天一张补签卡。',
    q4: '支持哪些语言？',
    a4: 'Nivolo 支持 15 种语言：英语、简体中文、西班牙语、法语、德语、日语、巴西葡萄牙语、意大利语、韩语、荷兰语、印度尼西亚语、越南语、印地语、繁体中文和土耳其语。设置时选择，之后可随时在设置中切换。',
    q5: '有 Android 版本吗？', a5: '暂时没有。Nivolo 目前只支持 iPhone。',
    q6: '换手机了怎么办？', a6: '登录 iCloud 后，Nivolo 会在你的 iCloud 里保存一份私密备份，设置新 iPhone 时可以恢复。你也可以把进度存成文件，设置时再恢复。',
    motto: '一点一点来', footPrivacy: '隐私政策',
    closeTitle: '你的第一个目标，只要 30 秒。',
    closeNote: '免费 · 无需云端账户',
  };
  const zhLabels = {
    trail: '排成一行的三十个脚印，每个代表一个月里的一天',
    week: '示例一周：周一和周二已记录，周三是休息日，周四已记录，周五漏记并由连续冻结保护（显示为冰蓝色火焰），周六已记录，周日是今天，还没有记录。',
    gem1: '“学习吉他”的宝石。换一颗看看', gem2: '“跑完 5 公里”的宝石。换一颗看看', gem3: '“做 20 顿饭”的宝石。换一颗看看',
    walk: '逐屏看看这款应用', prev: '上一个应用画面', next: '下一个应用画面',
    onPage: '本页内容', say: '每天五分钟，能积累多少', facts: 'Nivolo 还有这些', footer: '页脚',
    nivo: 'Nivo，Nivolo 的小企鹅', nivoLit: '小企鹅 Nivo，在黑暗中被身后的光照亮', dive: '深海 Nivo，泛着蓝色微光',
  };
  if (zh) {
    document.querySelectorAll('[data-home-copy]').forEach((element) => {
      const text = zhCopy[element.dataset.homeCopy];
      if (text) element.textContent = text;
    });
    document.querySelectorAll('[data-home-label]').forEach((element) => {
      const text = zhLabels[element.dataset.homeLabel];
      if (text) element.setAttribute('aria-label', text);
    });
  }

  // ── Top bar ──
  const nav = document.getElementById('nav');

  // ── A month of footprints ──
  // The scene is pinned, and one print lights for each day as you scroll
  // through it. The last stretch holds on day 30.
  const say = document.querySelector('.say');
  const trail = document.getElementById('trail');
  const prints = [...trail.children];
  const dayEl = document.getElementById('trailDay');
  const minEl = document.getElementById('trailMin');
  const showDay = (n) => {
    dayEl.textContent = zh ? `第 ${n} 天` : `Day ${n}`;
    minEl.textContent = zh ? `${n * 5} 分钟` : `${n * 5} minutes`;
  };
  if (!still) trail.classList.add('is-armed');
  let walked = -1;
  const light = () => {
    const r = say.getBoundingClientRect();
    const room = r.height - innerHeight;
    const through = room > 0 ? clamp(-r.top / room) : 1;
    const n = Math.max(1, Math.round(clamp((through - 0.03) / 0.8) * prints.length));
    if (n === walked) return;
    walked = n;
    prints.forEach((p, i) => p.classList.toggle('on', i < n));
    showDay(n);
  };
  showDay(prints.length);
  const onScroll = () => {
    nav.classList.toggle('is-stuck', scrollY > 16);
    if (!still) light();
  };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll, { passive: true });
  onScroll();

  // ── The streak flame ──
  // Keeps flickering with the same slow sway as the one in the app.
  const flame = document.getElementById('flame');
  if (flame && !still && 'IntersectionObserver' in window) {
    const edge = flame.querySelector('.streak-outline');
    const core = flame.querySelector('.streak-core');
    const tip = (k) => `M50 94 C32 94 18 82 19 65 C19 54 27 44 ${27 + 0.4 * k} 32 C${33 + 0.4 * k} 38 31 46 35 49 C36 35 ${53 + k} 22 ${47 + k} 7 C${63 + k} 17 68 33 64 46 C63 50 64 52 65 54 C69 51 75 45 ${75 + 0.35 * k} 39 C${78 + 0.35 * k} 49 75 54 79 62 C87 81 69 94 50 94Z`;
    const heart = (k) => `M50 86 C40 86 34 80 35 72 C36 65 42 61 46 55 Q${50 + k} 49 ${49 + k} 45 C${59 + k} 51 65 62 65 71 C65 80 59 86 50 86Z`;
    let burning = false;
    let raf = 0;
    const burn = (now) => {
      const k = 2.6 * Math.sin(now / 310) + 1.5 * Math.sin(now / 127) + 0.8 * Math.sin(now / 61);
      edge.setAttribute('d', tip(k));
      core.setAttribute('d', heart(k * 0.55 + 1.6 * Math.sin(now / 170 - 0.9)));
      raf = burning ? requestAnimationFrame(burn) : 0;
    };
    new IntersectionObserver(([entry]) => {
      burning = entry.isIntersecting;
      if (burning && !raf) raf = requestAnimationFrame(burn);
    }).observe(flame);
  }

  // ── Things that arrive as you reach them ──
  if ('IntersectionObserver' in window) {
    const arrive = (name, options) => {
      const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
        if (!entry.isIntersecting && entry.boundingClientRect.top >= 0) return;
        entry.target.classList.add(name);
        observer.unobserve(entry.target);
      }), options);
      return observer;
    };
    const seen = arrive('is-in', { rootMargin: '0px 0px -14% 0px', threshold: 0.55 });
    document.querySelectorAll('[data-reveal]').forEach((el) => seen.observe(el));
    // In a path or a shoal, each one arrives when you scroll down to it.
    const each = arrive('in', { rootMargin: '0px 0px -20% 0px', threshold: 0.4 });
    document.querySelectorAll('[data-each] > li').forEach((li) => each.observe(li));
  } else {
    document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-in'));
    document.querySelectorAll('[data-each] > li').forEach((li) => li.classList.add('in'));
  }

  // ── Deep-Sea Nivo on the Plus card ──
  // His sprite strip is a large image, so it is fetched when the card is close.
  document.querySelectorAll('.dive').forEach((dive) => {
    if (!('IntersectionObserver' in window)) return dive.classList.add('is-near');
    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      dive.classList.add('is-near');
      near.disconnect();
    }, { rootMargin: '1200px 0px' });
    near.observe(dive);
  });

  // ── Log today's action: Nivo leaves a footprint ──
  const thread = document.getElementById('thread');
  const log = document.getElementById('log');
  const today = document.getElementById('today');
  const words = {
    log: ['Log this action', '记录这个行动'],
    today: ['Today · Step 3 of 4', '今天 · 第 3 步，共 4 步'],
    saved: ['Footprint saved. Done for today.', '脚印已记下。今天就到这里。'],
  };
  // A footprint stays once it is down, as in the app: no Undo.
  const showLog = () => {
    const on = thread.classList.contains('is-logged');
    log.textContent = pick(words.log);
    log.hidden = on;
    today.textContent = pick(on ? words.saved : words.today);
  };
  log.addEventListener('click', () => { thread.classList.add('is-logged'); showLog(); });
  showLog();

  // ── The shelf ──
  // app-opals.js draws each gem from the app's own artwork and answers
  // gem-variation. Each gem starts on its own cut; a tap asks for another
  // and moves far enough round the colour wheel to be seen.
  const shelf = document.getElementById('shelf');
  const vary = (cut, version) => {
    cut.dataset.gem = String(version);
    cut.querySelector('[data-app-opal]')?.dispatchEvent(new CustomEvent('gem-variation', { detail: version }));
  };
  // The sheet of cuts is a large image, so it is fetched when the shelf is
  // close. Deferred scripts have all run by DOMContentLoaded, so the
  // renderer is listening by then.
  document.addEventListener('DOMContentLoaded', () => {
    const cutAll = () => shelf.querySelectorAll('[data-gem]').forEach((cut) => vary(cut, Number(cut.dataset.gem)));
    if (!('IntersectionObserver' in window)) return cutAll();
    const close = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      cutAll();
      close.disconnect();
    }, { rootMargin: '1200px 0px' });
    close.observe(shelf);
  });
  shelf.addEventListener('click', (event) => {
    const cut = event.target.closest('button.cut');
    if (!cut) return;
    const gem = cut.querySelector('[data-app-opal]');
    const hue = (Number(cut.dataset.hue || 0) + 75 + Math.random() * 50) % 360;
    cut.dataset.hue = String(hue);
    gem.style.setProperty('--gem-hue', `${hue}deg`);
    gem.style.setProperty('--gem-saturation', String([0.78, 1.08, 0.9][Math.floor(Math.random() * 3)]));
    vary(cut, Number(cut.dataset.gem) + [1, 3, 5, 7, 9][Math.floor(Math.random() * 5)]);
  });

  // ── One phone that walks through the app ──
  const phone = document.getElementById('phone');
  const shots = [...phone.querySelectorAll('img')];
  const screens = {
    home: [['Home', '主页'], ['Home, with today’s one action for each goal.', '主页会显示每个目标今天要做的一个行动。']],
    log: [['Log', '记录'], ['Log it with a quick note.', '写一句简短的备注，记录下来。']],
    done: [['Done', '完成'], ['Done for today, once each active goal has an action.', '每个进行中的目标都记录一次行动后，今天就到这里。']],
    goal: [['New goal', '新目标'], ['Start a goal in your own words.', '用你自己的话，开始一个目标。']],
    streak: [['Streak', '连续'], ['Your streak, and the days it was protected.', '你的连续记录，以及被保护的日子。']],
    store: [['Store', '商店'], ['The Store: a Streak Freeze for 150 Krill, and Nivo’s personalities.', '商店：150 个磷虾换一次连续冻结，还有 Nivo 的几种性格。']],
    profile: [['Profile', '我的'], ['Your level, streak, Krill, gems and steps.', '你的等级、连续天数、磷虾、宝石和步骤。']],
    gem: [['Gem', '宝石'], ['The gem you keep when a goal is done.', '完成目标后，留给你的那颗宝石。']],
  };
  const zhAlts = {
    home: 'Nivolo 主屏幕：Nivo、进行到第 3 步（共 4 步）的“学习吉他”目标，以及“记录这个行动”按钮。',
    log: '“慢速弹奏一首完整的歌曲”的记录面板，带有“练习了 20 分钟”等快捷备注。',
    done: '主屏幕显示“今天就到这里”：每个进行中的目标都已记录一次行动。',
    goal: '“新目标”页面在问你的目标是什么，已输入“跑完我的第一个 5 公里”。',
    streak: '连续页面：12 天连续记录，今天已受保护，下方是月历。',
    store: '商店：150 个磷虾换一次连续冻结，下面是 Nivo 的几种性格，从温柔派和犀利派开始。',
    profile: '我的：等级 7、12 天连续记录、240 个磷虾、4 颗宝石和 7 个步骤。',
    gem: '“做 20 顿饭”：收藏到的宝石、完成日期，以及赚到的 50 个磷虾。',
  };
  if (zh) shots.forEach((img) => { img.alt = zhAlts[img.dataset.k] || img.alt; });
  const walkName = document.getElementById('walkName');
  const walkCount = document.getElementById('walkCount');
  const cap = document.getElementById('cap');
  let at = 0;
  const fetchShots = () => shots.forEach((img) => {
    if (!img.dataset.src) return;
    img.src = img.dataset.src;
    delete img.dataset.src;
  });
  const showShot = (index) => {
    at = (index + shots.length) % shots.length;
    const [name, text] = screens[shots[at].dataset.k];
    shots.forEach((img, i) => img.classList.toggle('is-on', i === at));
    walkName.textContent = pick(name);
    walkCount.textContent = zh ? `${at + 1} / ${shots.length}` : `${at + 1} of ${shots.length}`;
    cap.textContent = pick(text);
  };
  document.getElementById('walkPrev').addEventListener('click', () => { fetchShots(); showShot(at - 1); });
  document.getElementById('walkNext').addEventListener('click', () => { fetchShots(); showShot(at + 1); });
  // The other screens are fetched once the phone is close, not with the first paint.
  if ('IntersectionObserver' in window) {
    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      fetchShots();
      near.disconnect();
    }, { rootMargin: '600px 0px' });
    near.observe(phone);
  } else fetchShots();
  showShot(0);

  // ── Nivo ──
  // The light behind him, and the name under him, follow the look he is wearing.
  const mascot = document.getElementById('mascot');
  const hero = mascot.querySelector('[data-nivo]');
  const look = document.getElementById('look');
  // The Chinese names match the app's catalogue (assets/collection-chapters-data.js).
  const zhLooks = {
    classic: '经典', deepsea: '深海', snowy: '雪花', blaze: '余烬', party: '派对', sick: '生病', ghost: '小幽灵',
    gold: '珍珠', glitch: '故障', porcelain: '青花瓷', jade: '翡翠', kintsugi: '金缮', focused: '专注', love: '爱心',
    starstruck: '星星眼', champion: '冠军', sleepy: '困困', rainy: '雨天',
  };
  let lookNames = null;
  const wear = () => {
    const id = hero.dataset.nivoAppearance || 'classic';
    mascot.dataset.look = id;
    look.textContent = (zh && zhLooks[id]) || lookNames?.[id] || look.textContent;
    if (lookNames || !hero.dataset.nivoAppearance) return;
    // nivo.js has loaded the looks by now. Ask for the very file it used,
    // so the names never cost a second download.
    lookNames = {};
    const used = performance.getEntriesByType('resource').find((entry) => entry.name.includes('/nivo-skins.js'));
    import(used ? used.name : skinsUrl).then(({ heroLooks }) => {
      lookNames = Object.fromEntries(heroLooks.map((item) => [item.id, item.name]));
      wear();
    }, () => {});
  };
  new MutationObserver(wear).observe(hero, { attributes: true, attributeFilter: ['data-nivo-appearance'] });
  wear();

  // He cheers when you reach for the last button.
  const endNivo = document.getElementById('endNivo');
  const endCta = document.getElementById('endCta');
  const cheer = () => endNivo.dispatchEvent(new CustomEvent('nivo-reaction', { detail: 3 }));
  endCta.addEventListener('pointerenter', cheer);
  endCta.addEventListener('focus', cheer);

  // ── Deep links ──
  // Late images change the page height after first paint. Re-apply the
  // hash once the layout has settled, and open any answer it points into.
  const settleHash = () => {
    if (!location.hash) return;
    const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (!target) return;
    for (let node = target; node; node = node.parentElement) if (node.tagName === 'DETAILS') node.open = true;
    target.scrollIntoView({ block: 'start' });
  };
  addEventListener('hashchange', settleHash);
  addEventListener('load', () => { settleHash(); setTimeout(settleHash, 500); });
})();
