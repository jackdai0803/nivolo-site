// Each stop is a pose offset from the resting rig. Flipper angles are in
// degrees and translations are in the original 1120-unit artwork frame.
const stops = {
  classic: [[140,{y:12}], [340,{rotate:-6,left:66,waveReach:.8}], [510,{rotate:-5,left:38}], [670,{rotate:-4,left:70,waveReach:.65,blink:.85}], [920,{left:12}]],
  deepsea: [[210,{y:12,left:-10,right:12}], [650,{y:-62,left:35,right:-35}], [940,{y:-32,left:9,right:-9,blink:.8}]],
  snowy: [[180,{y:12,rotate:-4}], [285,{rotate:6,left:22,right:-22}], [400,{rotate:-5,left:18,right:-18}], [510,{rotate:3}], [740,{y:-14,left:38,blink:1}]],
  blaze: [[190,{y:22,sy:-.045}], [400,{y:-82,left:40,right:-50,sy:.035}], [650,{y:12,sy:-.04}], [820,{y:-10}]],
  party: [[110,{y:14}], [295,{x:-19,y:-44,rotate:-6,right:-24}], [475,{y:10}], [685,{x:18,y:-57,rotate:6,right:-34,blink:.85}], [890,{y:7}]],
  melting: [[270,{x:-19,y:11,rotate:-6,blink:.55}], [590,{x:-8,y:-19,rotate:-2,right:-34}], [880,{right:-21,left:12}]],
  sick: [[260,{y:19,rotate:6,blink:.8}], [560,{y:8,rotate:4,left:30}], [760,{left:19}], [905,{left:31,blink:.45}]],
  ghost: [[300,{x:-37,y:-24,rotate:-5}], [590,{x:4,y:-55,left:29}], [865,{x:28,y:-23,rotate:3,right:-20}]],
  gold: [[215,{y:12,rotate:3}], [610,{rotate:-5,right:-28,left:12,y:-12}], [860,{right:-28,left:12,blink:.9}]],
  glitch: [[175,{x:-4}], [220,{x:38,rotate:3}], [335,{x:38,rotate:3}], [390,{x:-23,rotate:-3,left:33}], [545,{x:-23,left:33}], [630,{left:43}], [825,{left:16,blink:.65}]],
  focused: [[260,{y:17,rotate:4,blink:.55}], [490,{y:-22,rotate:-4}], [690,{y:-19,rotate:-4,left:23}], [900,{y:5,blink:.7}]],
  love: [[210,{rotate:-4,left:-12,right:12}], [470,{y:-13,left:58,right:-58}], [770,{y:8,sx:.025,blink:1,left:25,right:-25}]],
  starstruck: [[220,{y:9,rotate:3}], [385,{x:-9,y:-34,rotate:-9,left:48}], [680,{x:9,y:-22,rotate:5,right:-38}], [895,{y:-5,blink:.75}]],
  champion: [[205,{y:15,rotate:3}], [415,{y:-30,rotate:-4,left:75,right:-18}], [710,{y:-21,rotate:-3,left:70}], [890,{left:21,blink:.8}]],
  sleepy: [[335,{y:24,rotate:10,blink:.98}], [525,{y:25,rotate:11,blink:1}], [685,{y:-17,rotate:-3,blink:.12}], [905,{rotate:3,left:25,blink:.5}]],
  rainy: [[250,{x:-15,y:8,rotate:-7,left:28}], [455,{x:-18,rotate:-5,left:46}], [775,{x:18,y:-12,rotate:4,right:-22,blink:.7}]],
  'tai-chi': [[310,{y:12,left:18,right:-18}], [660,{y:-23,left:43,right:-43,blink:.92}], [915,{y:-11,left:20,right:-20,blink:.18}]],
  porcelain: [[300,{x:9,rotate:3}], [570,{x:-13,y:14,rotate:-7,right:-20,blink:.9}], [880,{x:-3,y:-9,rotate:-2,right:-10}]],
  jade: [[255,{y:21,rotate:-4}], [500,{x:19,y:-22,rotate:7,right:-28}], [735,{x:3,y:-14,rotate:-3,left:22}], [900,{blink:.65}]],
  kintsugi: [[280,{y:10,left:-9,right:10}], [565,{y:-17,rotate:-4,left:16,right:-31}], [870,{y:-8,left:35,right:-11,blink:.8}]],
  'early-supporter': [[220,{y:-15,left:16,right:-16}], [520,{y:25,rotate:6,blink:1}], [790,{y:-12,left:29,right:-29}]],
  'plum-blossom': [[210,{x:-9,rotate:-6}], [350,{y:-35,rotate:-4,left:26}], [515,{y:8}], [710,{y:-18,rotate:3,right:-18,blink:.7}]],
  jasmine: [[325,{y:-19,sy:.025,left:12,right:-12,blink:.7}], [565,{y:-21,blink:1}], [855,{y:11,rotate:3,left:20}]],
  camellia: [[210,{x:7,y:-12}], [530,{x:-21,rotate:-10,left:18}], [745,{rotate:-7,left:27,blink:.9}]],
  magnolia: [[330,{y:18,left:-10,right:10}], [620,{y:-33,left:36,right:-36}], [865,{y:-16,rotate:3,blink:.65}]],
  orchid: [[245,{x:-22,rotate:-6}], [505,{x:10,y:-21,rotate:2}], [720,{x:24,y:-32,rotate:7,right:-35}], [945,{right:-10}]],
  osmanthus: [[230,{x:-18,rotate:-4,right:-15}], [500,{x:19,rotate:5,left:22}], [760,{x:7,y:8,rotate:2,blink:.9}]],
  crabapple: [[185,{y:16,rotate:4}], [345,{x:19,y:-49,rotate:8}], [540,{x:10,y:8,rotate:2}], [720,{x:-9,y:-22,rotate:-3,left:30}]],
  peony: [[230,{left:12,rotate:4}], [535,{left:68,waveReach:.32,rotate:-6}], [790,{left:35,right:-28,rotate:-2,blink:.9}]],
  'white-lotus': [[335,{y:12,left:-11,right:11,blink:.9}], [740,{y:-28,left:48,right:-48}], [930,{y:-16,left:30,right:-30}]],
  'tree-peony': [[235,{y:-10,rotate:-3}], [565,{y:24,rotate:10,left:26,blink:1}], [795,{rotate:4,right:-21}]],
  'spider-lily': [[230,{x:-14,rotate:-5,left:25}], [475,{x:4,y:-20,left:57}], [755,{x:17,rotate:5,left:10,right:-49}]],
  anubis: [[245,{y:-13,sy:.025}], [495,{y:12,rotate:4,left:22,blink:.8}], [820,{y:-8,left:22}]],
  horus: [[190,{y:14,left:-10,right:10}], [430,{y:-48,left:62,right:-62}], [720,{y:-22,rotate:-5,left:49,right:-15}]],
  athena: [[285,{x:14,rotate:6}], [570,{y:15,rotate:3,blink:.9}], [795,{y:-13,left:29,rotate:-3}]],
  poseidon: [[200,{x:-23,y:12,rotate:-6}], [465,{x:-7,y:-37,rotate:-2,right:-32}], [735,{x:25,y:-12,rotate:5,right:-16}]],
  artemis: [[205,{x:14,rotate:5}], [525,{x:-20,y:-18,rotate:-6,left:38,right:13}], [805,{x:-7,rotate:-2,left:17}]],
  apollo: [[240,{rotate:-5,left:35}], [410,{rotate:-2,left:12}], [615,{rotate:5,left:43,y:-13}], [850,{rotate:2,left:12,blink:.75}]],
  zeus: [[215,{y:19,rotate:5,blink:.4}], [395,{y:-34,rotate:-8,left:68,right:-24}], [600,{y:-24,rotate:-7,left:63}], [835,{y:8,left:13}]],
  medusa: [[320,{x:-17,rotate:-7}], [655,{x:15,y:-10,rotate:6,right:-23}], [890,{x:3,rotate:2,blink:.88}]],
  hades: [[350,{y:23,rotate:4,blink:.6}], [705,{y:-30,rotate:-4,left:32}], [945,{y:-14,left:15}]],
};

const FIRST_HELLO_MS = 1240;
const rest = {};
// Blend offsets into the running idle pose so there is no snap at either end.
function blendStops(frames, ms, duration, idle) {
  if (ms <= 0 || ms >= duration) return idle;
  let start = 0, from = rest, end = duration, to = rest;
  for (const [time, target] of frames) {
    if (ms <= time) { end = time; to = target; break; }
    start = time;
    from = target;
  }
  const fraction = (ms - start) / (end - start);
  const blend = fraction * fraction * (3 - 2 * fraction);
  const pose = { ...idle, steadyTail: true, reacting: true };
  for (const key of ['x','y','rotate','sx','sy','left','right','waveReach','blink']) {
    const offset = (from[key] || 0) * (1 - blend) + (to[key] || 0) * blend;
    if (key === 'blink') pose.blink = idle.blink + (1 - idle.blink) * offset;
    else pose[key] = (idle[key] || 0) + offset;
  }
  return pose;
}

export function shortWelcomeAt(look, ms, idle) {
  return blendStops(stops[look] || stops.classic, ms, FIRST_HELLO_MS, idle);
}

// After the first hello, each character spends a few beats on its own activity.
// Times here start at the beginning of that second phrase.
const activities = {
  classic: [[350,{x:-13,rotate:-4}], [900,{left:65,waveReach:.8}], [1330,{left:34}], [1740,{left:60,waveReach:.55}], [2580,{y:12,blink:.88}]],
  deepsea: [[700,{x:-38,y:-34,rotate:-4}], [1460,{x:5,y:-78,left:38,right:-38}], [2280,{x:36,y:-44,rotate:4}], [3040,{y:8,left:-8,right:8}]],
  snowy: [[470,{y:18,left:-13,right:13}], [670,{rotate:-7,blink:.8}], [830,{rotate:6}], [1020,{rotate:-3}], [1690,{x:22,left:44,y:-25}], [2560,{x:8,left:19}]],
  blaze: [[580,{y:24,sy:-.045}], [870,{y:-58,right:-55,left:41}], [1250,{y:9,sy:-.035}], [1990,{left:43,rotate:-5}], [2700,{left:18,blink:.7}]],
  party: [[450,{x:-24,rotate:-7}], [920,{x:26,rotate:7,right:-48}], [1460,{x:22,rotate:5,right:-46}], [2020,{x:-13,rotate:-4,right:-24}], [2650,{y:8,blink:.9}]],
  melting: [[510,{rotate:-6,x:-20,right:12,blink:.65}], [1150,{y:14,left:-19,right:9}], [1960,{x:10,rotate:3,right:-38}], [2710,{right:-23,y:-10}]],
  sick: [[560,{rotate:6,y:13,blink:.7}], [900,{left:21,right:-10,y:20,blink:1}], [1540,{rotate:-3,left:26}], [2470,{left:17,blink:.6}]],
  ghost: [[650,{x:-40,y:-18,rotate:-5}], [1410,{x:-8,y:-68,left:38}], [2130,{x:44,y:-31,rotate:6,right:-32}], [2890,{x:9,y:4}]],
  gold: [[400,{right:13,rotate:4,y:18}], [680,{right:-44,left:10,y:-16}], [1180,{rotate:-4,left:27}], [1800,{left:46,right:-9}], [2030,{left:17,y:20,rotate:-5}], [2460,{left:9,rotate:-3}], [2630,{left:49,y:-15,right:-12}], [3170,{right:-30,rotate:4}], [3670,{right:-45,left:15}], [3900,{right:-15,rotate:5,y:17}], [4180,{right:-22,blink:.72}]],
  glitch: [[400,{x:4,left:24}], [465,{x:40,left:34}], [840,{x:40,left:34}], [930,{x:-29,right:-36}], [1400,{x:-29,right:-36}], [1490,{x:6,rotate:4}], [2320,{left:23,blink:.8}]],
  focused: [[500,{y:19,rotate:5}], [1180,{x:-16,y:16,rotate:-3}], [1640,{x:16,y:14,rotate:3}], [2140,{y:-24,rotate:-3}], [2740,{left:23,blink:.7}]],
  love: [[510,{x:-13,rotate:-5,left:-6,right:8}], [1130,{left:54,right:-54,y:-19}], [1650,{left:46,right:-46,blink:1}], [2370,{rotate:4,y:12,left:16,right:-16}]],
  starstruck: [[450,{x:-13,rotate:-7}], [990,{y:-36,left:54,rotate:-6}], [1640,{x:17,y:-20,rotate:6,right:-37}], [2330,{y:-9,left:21,right:-20}]],
  champion: [[540,{rotate:3,y:10}], [1060,{left:68,y:-27,rotate:-5}], [1590,{left:62,right:-36,y:-20}], [2370,{y:14,rotate:5,blink:.85}]],
  sleepy: [[780,{rotate:9,y:22,blink:.82}], [1530,{rotate:13,y:28,blink:1}], [2020,{rotate:9,y:19,blink:.94}], [2240,{rotate:-3,y:-14}], [2910,{rotate:4,left:19,blink:.5}]],
  rainy: [[530,{x:-19,left:46,rotate:-6}], [1150,{x:-21,left:49,blink:.6}], [1790,{x:13,rotate:5,right:-27}], [2570,{y:10,left:17,right:-16}]],
  'tai-chi': [[700,{y:-14,left:39,right:-13}], [1450,{y:-25,left:32,right:-42}], [2250,{y:9,left:10,right:-38}], [2950,{y:14,left:16,right:-16,blink:.85}]],
  porcelain: [[560,{x:20,rotate:7}], [1150,{x:-26,rotate:-13,right:-38}], [1570,{x:-19,rotate:-10,right:-31}], [1970,{y:18,rotate:5,blink:.85}], [2700,{right:-12,y:-12}]],
  jade: [[460,{y:31,rotate:-6}], [930,{x:31,y:-52,rotate:11,right:-28}], [1240,{x:18,y:12,rotate:3}], [1760,{x:-28,y:-33,rotate:-9,left:46}], [2520,{rotate:3,y:10}]],
  kintsugi: [[690,{y:13,rotate:3}], [1340,{y:-18,right:-34}], [1940,{rotate:-5,left:36,right:-16}], [2650,{y:10,blink:.8}]],
  'early-supporter': [[500,{left:32,right:-32,y:-15}], [1190,{rotate:7,y:24,blink:.92}], [1670,{rotate:6,y:21,blink:.8}], [2440,{y:-14,left:21,right:-21}]],
  'plum-blossom': [[520,{x:-16,rotate:-6}], [920,{x:8,y:-34,left:30}], [1310,{x:14,y:8}], [1910,{x:-8,rotate:-4,right:-20}], [2570,{blink:.75}]],
  jasmine: [[650,{y:-24,rotate:-5,left:26,right:-23,blink:.6}], [1250,{y:-43,sy:.035,left:37,right:-33,blink:1}], [1580,{y:-37,left:30,right:-24,blink:1}], [2170,{y:20,rotate:7,left:17}], [2850,{rotate:2}]],
  camellia: [[620,{x:-19,rotate:-8,left:16}], [1320,{x:-24,rotate:-11,left:29}], [2040,{x:10,y:-15,rotate:4}], [2710,{y:9,blink:.8}]],
  magnolia: [[640,{y:17,left:-11,right:11}], [1420,{y:-30,left:37,right:-37}], [2010,{rotate:4,right:-33}], [2830,{left:13,y:7}]],
  orchid: [[480,{x:-23,rotate:-7}], [1050,{x:1,y:-23}], [1580,{x:27,y:-31,right:-41,rotate:7}], [2180,{x:11,y:4,rotate:3}], [2780,{left:18,blink:.55}]],
  osmanthus: [[640,{x:-23,rotate:-5,right:-18}], [1380,{x:20,rotate:6,left:24}], [2120,{x:8,y:-16,left:33}], [2840,{y:6,blink:.8}]],
  crabapple: [[500,{x:9,y:13}], [820,{x:25,y:-43,rotate:8}], [1140,{x:17,y:11}], [1710,{x:-18,y:-25,rotate:-5,left:31}], [2310,{y:7,blink:.55}]],
  peony: [[510,{rotate:4,left:12}], [1120,{rotate:-7,left:65,waveReach:.4}], [1700,{rotate:-3,left:42,right:-27}], [2480,{rotate:4,right:-30,blink:.7}]],
  'white-lotus': [[730,{y:15,left:-12,right:12,blink:.9}], [1610,{y:-26,left:49,right:-49}], [2340,{y:-21,left:40,right:-40}], [2980,{y:6,left:16,right:-16}]],
  'tree-peony': [[530,{y:-10,rotate:-4}], [1250,{y:26,rotate:10,left:29,blink:1}], [1820,{rotate:8,y:17}], [2570,{right:-26,y:-8}]],
  'spider-lily': [[550,{x:-16,rotate:-6,left:30}], [1140,{y:-18,left:55}], [1820,{x:19,rotate:6,right:-52}], [2560,{x:8,right:-25,blink:.6}]],
  anubis: [[670,{sy:.025,y:-15}], [1320,{rotate:4,y:14,left:26,blink:.83}], [2090,{left:31,right:-17,y:-10}], [2800,{left:12}]],
  horus: [[480,{y:14}], [1070,{y:-46,left:60,right:-60}], [1620,{x:-15,rotate:-6,left:49,right:-14}], [2300,{x:17,rotate:4,right:-39}]],
  athena: [[590,{x:18,rotate:6}], [1230,{right:-28,y:7,rotate:4}], [1890,{x:-13,rotate:-4,left:30}], [2580,{y:13,blink:.8}]],
  poseidon: [[610,{x:-21,y:14,rotate:-5}], [1270,{x:2,y:-35,right:-43}], [1910,{x:25,y:-14,right:-34,rotate:6}], [2630,{x:9,y:9}]],
  artemis: [[530,{x:15,rotate:5}], [1200,{x:-21,rotate:-6,left:43,right:15}], [1700,{x:-19,left:39}], [2210,{x:8,y:-12,right:-22}]],
  apollo: [[470,{rotate:-4,right:-28}], [790,{rotate:2,right:-12,left:23}], [1170,{rotate:4,right:-35}], [1550,{rotate:-3,right:-12,left:29}], [2410,{rotate:4,blink:.65}]],
  zeus: [[540,{y:18,rotate:4}], [910,{y:-26,rotate:-7,right:-52,left:30}], [1540,{rotate:-5,right:-50}], [2130,{y:12,right:-12}], [2700,{left:19,blink:.6}]],
  medusa: [[650,{x:-21,rotate:-8}], [1370,{x:16,y:-12,rotate:7,right:-23}], [2080,{x:-9,rotate:-3,left:21}], [2780,{blink:.82}]],
  hades: [[780,{y:24,rotate:4,blink:.65}], [1510,{y:-31,rotate:-5,left:33}], [2260,{x:12,y:-19,left:25}], [2940,{y:8,rotate:2}]],
};

const ACTIVITY_START = 1380;
export function previousWelcomeAt(look, ms, idle) {
  if (ms <= FIRST_HELLO_MS) return shortWelcomeAt(look, ms, idle);
  const frames = activities[look];
  if (!frames || ms < ACTIVITY_START) return idle;
  const duration = frames.at(-1)[0] + 620;
  // Only the activity repeats. Leave a quiet interval for reading goals.
  const time = (ms - ACTIVITY_START) % (duration + 13000);
  const pose = blendStops(frames, time, duration, idle);
  if (pose !== idle && look === 'gold') pose.shellTime = time;
  return pose;
}

// Pose peaks for interactions anchored to a prop or a character power.
const actionPoses = {
  classic: [[470,{x:12,rotate:4}], [970,{x:-23,rotate:-5,left:50,waveReach:.35}], [1150,{left:22}], [1450,{y:-26,left:68,waveReach:.75}], [2510,{y:10,blink:.8}]],
  deepsea: [[720,{x:13,y:-27,rotate:3}], [1360,{x:34,y:-42,rotate:8}], [1775,{x:38,y:-24,rotate:10}], [1950,{x:-19,y:20,rotate:-5,blink:.86}], [2370,{y:-14,left:23,right:-23}]],
  snowy: [[540,{x:-24,y:22,left:22,rotate:-6}], [680,{x:3,y:17,rotate:7}], [790,{x:-15,y:10,rotate:-6}], [920,{x:-18,y:3,left:58}], [1380,{x:21,y:-39,rotate:7}], [2280,{x:28,rotate:9,right:-35}], [2740,{blink:.63}]],
  party: [[600,{x:9,rotate:5}], [860,{x:-20,rotate:-5,left:46}], [1080,{y:16,rotate:6,left:64}], [1340,{y:-26,rotate:-3,left:52}], [2110,{left:18,right:-30,blink:.78}]],
  sleepy: [[660,{y:24,rotate:10,blink:.9}], [1570,{y:36,rotate:15,blink:1}], [2090,{y:36,rotate:15,blink:1}], [2310,{y:-54,rotate:-8,left:35,right:-27}], [2590,{y:10,rotate:4,left:12}], [2940,{rotate:2,left:9}]],
  focused: [[430,{y:14,rotate:4}], [970,{x:15,y:23,rotate:4,right:-9}], [1360,{x:-5,y:20,rotate:-2,right:-14,left:31}], [1850,{x:-11,y:11,rotate:1,left:23}], [2630,{y:-16,blink:.66}]],
  love: [[460,{y:13,sy:-.03,left:-12,right:9}], [760,{x:12,y:-15,rotate:6,left:27,right:-54}], [1140,{x:3,y:-7,rotate:3,right:-35}], [1590,{x:14,y:-10,rotate:6,left:33,right:-56}], [2370,{rotate:-4,blink:.82}]],
  kintsugi: [[580,{y:15,x:-18,rotate:-5}], [1080,{x:-22,y:7,left:49,rotate:-4}], [1730,{x:-23,rotate:-7,left:43}], [2300,{y:-10,left:21,blink:.55}]],
  champion: [[480,{x:7,rotate:7,left:28}], [940,{y:12,x:-17,rotate:-4,left:61}], [1500,{x:-24,y:15,rotate:-8,left:57}], [1750,{rotate:4,left:42}], [2400,{y:-20,sx:.015,left:20,blink:.55}]],
};

// Seasonal props already have tap reactions. Give each a short Home phrase
// on the same clock, leaving the longer quiet interval between performances.
const seasonalActions = {
  hearthside: [[310,{rotate:3,right:-9}], [660,{y:7,rotate:5,blink:.48}], [970,{rotate:2,right:-5}]],
  sproutling: [[290,{rotate:-4,right:-17}], [625,{x:-17,rotate:-7,right:-35,left:12}], [965,{x:-6,rotate:-2,right:-18}]],
  sunsplash: [[330,{y:12,rotate:5,left:25}], [595,{y:17,rotate:7,left:37,blink:.45}], [920,{y:-9,rotate:-2,left:12}]],
  maplewood: [[240,{y:13}], [480,{y:-24,rotate:-4,left:25}], [765,{rotate:2,left:10}], [965,{y:6,blink:.56}]],
};
const flowerLooks = new Set(['plum-blossom', 'jasmine', 'camellia', 'magnolia', 'orchid',
  'osmanthus', 'crabapple', 'peony', 'white-lotus', 'tree-peony', 'spider-lily']);
const flowerReveal = [
  [320, {x: -16, rotate: 4, right: 14}],
  [690, {x: -22, y: 8, rotate: 3, right: -16}],
  [1140, {y: -21, rotate: -4, right: -40}],
  [1640, {y: -15, rotate: -3, right: -34}],
  [2020, {x: -11, rotate: 4, right: 9, blink: .48}],
];
const flowerRevealMs = 2300;

const mythicActions = new Set(['anubis','horus','athena','poseidon','artemis','apollo','zeus','medusa','hades']);
export function homeWelcomeAt(look, ms, idle) {
  if (look === 'tai-chi') {
    const pose = previousWelcomeAt(look, ms, idle);
    return { ...pose, rotate: 0, taiChiTime: ms };
  }
  if (Object.hasOwn(seasonalActions, look)) {
    const t = ms % 14900;
    const pose = blendStops(seasonalActions[look], t, 1240, idle);
    return pose === idle ? idle : { ...pose, seasonGestureMs: t };
  }
  if (look === 'gold' || ms <= FIRST_HELLO_MS) return previousWelcomeAt(look, ms, idle);
  const frames = actionPoses[look] || activities[look];
  if (!frames || ms < ACTIVITY_START) return idle;
  const myth = mythicActions.has(look);
  const duration = myth ? 4600 : Math.max(3450, frames.at(-1)[0] + 620);
  const reveal = flowerLooks.has(look) ? flowerRevealMs : 0;
  const time = (ms - ACTIVITY_START) % (duration + reveal + 13000);
  if (time < reveal) {
    return { ...blendStops(flowerReveal, time, flowerRevealMs, idle), flowerRevealTime: time };
  }
  const actionTime = time - reveal;
  const pose = blendStops(frames, actionTime, duration, idle);
  if (pose === idle) return idle;
  if (myth) pose.homePowerTime = actionTime;
  else pose.homeActionTime = actionTime;
  return pose;
}
