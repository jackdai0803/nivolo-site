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

export const HOME_WELCOME_MS = 1240;
const rest = {};
// Blend offsets into the running idle pose so there is no snap at either end.
export function homeWelcomeAt(look, ms, idle) {
  if (ms <= 0 || ms >= HOME_WELCOME_MS) return idle;
  const frames = stops[look] || stops.classic;
  let start = 0, from = rest, end = HOME_WELCOME_MS, to = rest;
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
