const copy = {
  en: {
    title: 'Motion study',
    intro: ['Small steps', 'add up.'],
    goal: ['Start with', 'one goal.'],
    goalDetail: 'Like learning to play a song.',
    log: ['Log a little', 'progress.'],
    logDetail: 'Fifteen minutes of guitar counts.',
    opal: ['Finish a goal.', 'Find an opal.'],
    opalDetail: 'Keep a piece of what you achieved.',
    play: 'Play',
    pause: 'Pause',
    replay: 'Replay',
    position: 'Playback position',
    description: 'Nivo greets you in an icy landscape. Nivolo helps you pick a goal, log your progress, and collect opals for finished goals.',
  },
  'zh-Hans': {
    title: '动效预览',
    intro: ['每一小步，', '都算数。'],
    goal: ['从一个', '小目标开始。'],
    goalDetail: '比如学会弹一首歌。',
    log: ['记下你的', '一点进步。'],
    logDetail: '练了十五分钟吉他，也算进步。',
    opal: ['完成目标，', '收获欧泊。'],
    opalDetail: '把每一次成就留作纪念。',
    play: '播放',
    pause: '暂停',
    replay: '重播',
    position: '播放进度',
    description: 'Nivo 在冰雪中迎接你。在 Nivolo 设定目标、记录进度，完成目标后收藏欧泊。',
  },
};

const duration = 9;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const stage = document.querySelector('.stage');
const beats = [...stage.querySelectorAll('[data-beat]')];
const playButton = document.querySelector('[data-play]');
const seek = document.querySelector('[data-seek]');
const clock = document.querySelector('[data-time]');
const languageButton = document.querySelector('[data-language]');
const ease = 'cubic-bezier(.22, .72, .26, 1)';
let elapsed = 0;
let started = 0;
let frame = 0;
let playing = false;
let language = 'en';

function t(key) {
  return copy[language][key];
}

function pose(second, opacity, transform = 'none', easing = ease) {
  return { offset: second / duration, opacity, transform, easing };
}

function track(element, poses) {
  const first = poses[0];
  const last = poses.at(-1);
  if (first.offset > 0) poses.unshift({ ...first, offset: 0 });
  if (last.offset < 1) poses.push({ ...last, offset: 1 });
  const animation = element.animate(poses, { duration: duration * 1000, fill: 'both' });
  animation.pause();
  return animation;
}

const brand = stage.querySelector('.brand');
const night = stage.querySelector('.night');
const nivo = stage.querySelector('.nivo-slot');
const phone = stage.querySelector('.phone-slot');
const log = stage.querySelector('.log-screen');
const opal = stage.querySelector('.opal-slot');

const tracks = [
  track(beats[0], [pose(0, 1), pose(1.65, 1), pose(2.03, 0, 'translateY(-.18em)')]),
  track(beats[1], [pose(1.87, 0, 'translateY(.22em)'), pose(2.3, 1), pose(3.66, 1), pose(4.01, 0, 'translateY(-.18em)')]),
  track(beats[2], [pose(3.86, 0, 'translateY(.22em)'), pose(4.29, 1), pose(5.66, 1), pose(6.07, 0, 'translateY(-.18em)')]),
  track(beats[3], [pose(6.05, 0, 'translateY(.22em)'), pose(6.65, 1)]),
  track(nivo, [
    pose(0, 1, 'translateY(3%) rotate(-5deg) scale(.96)'),
    pose(.65, 1, 'translateY(-1%) rotate(1deg) scale(1.025)'),
    pose(1.35, 1),
    pose(1.55, 1),
    pose(2.16, 0, 'translateY(-12%) scale(.29)'),
  ]),
  track(phone, [
    pose(1.64, 0, 'translateY(8%) rotate(6deg) scale(.79)'),
    pose(2.26, 1, 'rotate(-4deg)'),
    pose(3.48, 1, 'rotate(-3deg)'),
    pose(4.3, 1, 'translateY(1%) scale(1.055)'),
    pose(5.48, 1, 'translateY(1%) scale(1.055)'),
    pose(6.12, 0, 'translateY(12%) rotate(7deg) scale(.75)'),
  ]),
  track(log, [
    pose(3.69, 0, 'translateY(88%)'),
    pose(4.17, 1),
  ]),
  track(stage.querySelector('.tap'), [
    pose(3.37, 0, 'scale(.45)'),
    pose(3.49, .95, 'scale(.76)'),
    pose(3.76, 0, 'scale(1.55)'),
  ]),
  track(night, [pose(5.71, 0), pose(6.43, 1)]),
  track(brand, [
    { color: '#10233b', offset: 0 },
    { color: '#10233b', offset: 5.77 / duration },
    { color: '#f5f9ff', offset: 6.15 / duration },
  ]),
  track(opal, [
    pose(5.77, 0, 'translateY(14%) rotate(-17deg) scale(.32)'),
    pose(6.43, 1, 'translateY(-4%) rotate(-6deg) scale(1.035)'),
    pose(7.12, 1, 'rotate(2deg) scale(.995)'),
    pose(9, 1, 'translateY(-2%) rotate(-1deg)', 'linear'),
  ]),
  track(stage.querySelector('.spark-high'), [
    pose(6.43, 0, 'rotate(-15deg) scale(.15)'),
    pose(6.63, .9, 'rotate(3deg) scale(1)'),
    pose(7.01, 0, 'rotate(13deg) scale(.25)'),
  ]),
  track(stage.querySelector('.spark-low'), [
    pose(6.6, 0, 'rotate(-9deg) scale(.2)'),
    pose(6.78, .78),
    pose(7.09, 0, 'rotate(12deg) scale(.25)'),
  ]),
];

function showAt(second) {
  elapsed = Math.min(duration, Math.max(0, second));
  const reduce = reducedMotion.matches;
  stage.toggleAttribute('data-reduced', reduce);

  if (reduce) {
    const chapter = elapsed < 1.95 ? 0 : elapsed < 3.95 ? 1 : elapsed < 6.08 ? 2 : 3;
    beats.forEach((beat, index) => beat.toggleAttribute('data-shown', index === chapter));
    nivo.toggleAttribute('data-shown', chapter === 0);
    phone.toggleAttribute('data-shown', chapter === 1 || chapter === 2);
    log.toggleAttribute('data-shown', chapter === 2);
    opal.toggleAttribute('data-shown', chapter === 3);
    night.toggleAttribute('data-shown', chapter === 3);
    stage.toggleAttribute('data-finale', chapter === 3);
  } else {
    for (const animation of tracks) animation.currentTime = elapsed * 1000;
  }

  const seconds = Math.floor(elapsed);
  seek.value = elapsed;
  clock.textContent = `0:${String(seconds).padStart(2, '0')} / 0:09`;
}

function updatePlayButton() {
  playButton.toggleAttribute('data-playing', playing);
  playButton.querySelector('[data-copy]').textContent = t(
    playing ? 'pause' : elapsed >= duration ? 'replay' : 'play',
  );
}

function pause() {
  cancelAnimationFrame(frame);
  playing = false;
  updatePlayButton();
}

function tick(now) {
  showAt((now - started) / 1000);
  if (elapsed >= duration) {
    pause();
    return;
  }

  frame = requestAnimationFrame(tick);
}

function setLanguage(next) {
  language = next;
  document.documentElement.lang = next;
  document.title = `Nivolo · ${t('title')}`;
  for (const element of document.querySelectorAll('[data-copy]')) {
    const value = t(element.dataset.copy);
    if (Array.isArray(value)) {
      const emphasis = document.createElement('em');
      emphasis.textContent = value[1];
      element.replaceChildren(value[0], document.createElement('br'), emphasis);
    } else {
      element.textContent = value;
    }
  }

  stage.setAttribute('aria-label', t('description'));
  seek.setAttribute('aria-label', t('position'));
  languageButton.lang = next === 'en' ? 'zh-Hans' : 'en';
  languageButton.textContent = next === 'en' ? '中文' : 'English';
  updatePlayButton();
}

function play() {
  if (elapsed >= duration) showAt(0);
  started = performance.now() - elapsed * 1000;
  playing = true;
  frame = requestAnimationFrame(tick);
  updatePlayButton();
}

playButton.addEventListener('click', () => {
  if (playing) pause();
  else play();
});

seek.addEventListener('input', () => {
  const requestedTime = seek.valueAsNumber;
  pause();
  showAt(requestedTime);
  updatePlayButton();
});

languageButton.addEventListener('click', () => {
  setLanguage(language === 'en' ? 'zh-Hans' : 'en');
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden) pause();
});

function applyMotionPreference() {
  if (reducedMotion.matches) {
    for (const animation of tracks) animation.cancel();
  }
  showAt(elapsed);
}

reducedMotion.addEventListener('change', applyMotionPreference);

const params = new URLSearchParams(location.search);
if (params.has('embed')) {
  document.documentElement.dataset.embed = '';
  setLanguage(params.get('lang') === 'zh-Hans' ? 'zh-Hans' : 'en');
  const loaded = document.readyState === 'complete'
    ? Promise.resolve()
    : new Promise(resolve => window.addEventListener('load', resolve, { once: true }));
  let visible = false;
  const visibility = new IntersectionObserver(async ([entry]) => {
    visible = entry.isIntersecting;
    if (!visible) {
      pause();
      return;
    }

    if (elapsed > 0 || playing || reducedMotion.matches) return;
    await loaded;
    await document.fonts.ready;
    if (visible && !playing && !reducedMotion.matches && !document.hidden && elapsed === 0) play();
  });
  visibility.observe(stage);
}
if (params.has('render')) {
  document.documentElement.dataset.render = '';
  window.seekMotionStudy = showAt;
}

applyMotionPreference();
playButton.disabled = false;
seek.disabled = false;
