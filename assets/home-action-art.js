// These props use the same artwork coordinates as the mascot rig. The small
// foreground actions stay beside the face and clear of the Home controls.
const path = (d, fill, stroke = 'none', width = 8) =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
const line = (d, color, width = 9) => path(d, 'none', color, width);
const circle = (x, y, r, fill, stroke = 'none') =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="8"/>`;
const ellipse = (x, y, rx, ry, fill, stroke = 'none') =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="8"/>`;
const shape = (x, y, content, angle = 0) =>
  `<g transform="translate(${x} ${y}) rotate(${angle})">${content}</g>`;
const star = (color = '#fff0b2') => path('M0-35Q8-8 33 0Q8 8 0 35Q-8 8-33 0Q-8-8 0-35Z',color,'#a27646',3);
const droplet = (fill = '#aeeafa') => path('M0-53C-9-29-39-2-35 19C-29 60 30 55 35 19C39-3 9-29 0-53Z',fill,'#577f9f',5)+line('M-17 16Q-16 31-5 33','#ffffff',6);
const flame = (fill = '#f18b3f') => path('M0 68C-52 67-77 23-49-16Q-44 9-30 8C-37-37 6-46 10-95C65-52 71-5 52 22Q50 61 0 68Z',fill,'#8c472f',5)+path('M5 60C-27 61-29 33-12 15L-6 27Q-6 3 15-12C36 26 36 58 5 60Z','#ffe7a2');
const heart = path('M0 77C-37 48-85 14-72-26Q-56-69 0-34Q41-77 67-38C96 3 43 54 0 77Z','#ec8faa','#a64f73',7)+line('M-49-25Q-42-40-23-36','#ffdfdf',8);
const flower = (color, middle = '#f6c474', petal = 0) => {
  const petals = Array.from({length:5},(_,index)=>shape(0,0,ellipse(0,-37,26,38,color,'#895e6a'),index*72+petal)).join('');
  return petals+circle(0,0,18,middle,'#a87551');
};
const leaf = (color = '#769675') => path('M-57 18Q-38-61 62-30Q35 40-57 18Z',color,'#4e6753',5)+line('M-47 14Q12-14 48-27','#d0d9ae',5);
const ghost = color => path('M-75 35V-9C-75-110 76-110 76-9V43Q47 19 30 55Q11 26-13 57Q-44 31-75 55Z',color,'#7183a8',6)+circle(-22,-23,9,'#364560')+circle(22,-23,9,'#364560');
const lamp = lit => path('M-53-62H53L42-82H-42ZM-54 76H54V59H-54ZM-41-61H41L32 60H-32Z','#776156','#3c4147',6)+path('M-30-47H30L24 53H-24Z',lit?'#ffd68f':'#83929b')+line('M-35-79C-35-129 35-129 35-79','#513b31',9)+(lit?path('M4 42Q-32 33 1-13Q30 25 4 42Z','#fff7c7'):'');
const pencil = path('M-60 8L32-67L53-44L-38 35L-70 48Z','#d4a269','#794d43',5)+path('M-70 48L-61 22L-47 39Z','#404859');
const tile = path('M-80-62Q-80-77-65-77H66Q81-77 81-62V57Q81 74 67 74H-66Q-80 74-80 58Z','#fff8e4','#587faa',7);
const sprig = line('M-95 56Q-40 31 0 0T81-61','#665b4b',12)+shape(-3,-7,leaf(),28)+shape(46,-34,leaf(),-60);
const butterfly = path('M0 8C-87 45-107-89-42-65Q-10-53 0-6Q11-55 43-66C107-88 84 46 0 8Z','#d3b3e9','#825b9c',6)+path('M0 8C-59 80-75 19-53 6Q-30-4 0 8Q31-4 54 6C75 22 57 79 0 8Z','#ac87cd','#825b9c',6)+line('M0 26V-11M0-9L-16-33M0-9L16-33','#55466a',6);
const fanEdge = path('M0 67L-99-17Q0-140 99-17Z','#e5a8af','#934e6d',7)+line('M0 61L-56-50M0 61V-76M0 61L54-47','#fff1d9',8);
const floating = (asset, frames) => [asset, frames];
const still = (asset, x, y, start, end, size = 1) => floating(asset, [[start,x,y,size,0,0],[start+210,x,y,size],[end-275,x,y,size],[end,x,y,size,0,0]]);
const dotTrail = (colors, points, start, step = 130) => points.map(([x,y],i) => still(star(colors[i%colors.length]),x,y,start+i*step,start+i*step+620,.4+i%3*.13));
const confetti = ['#ffd474','#8ddac3','#f3a5bc','#a8acfb','#ee8768'];
const coin = path('M0-77L56-56L70 7L44 63L-8 80L-66 43L-72-15L-42-65Z','#64ac8a','#327365',7)+path('M0-53L37-38L49 6L27 45L-6 53L-43 27L-50-10L-28-44Z','#a9e2b5','#f0f7c9',5);

export const homeActionArt = {
  classic: [
    still(tile, 246, 735, 380, 2690, 1.34),
    floating(line('M-48-2L-9 38L54-40','#428466',18), [[930,246,735,.1,0,0],[1040,246,735,.7],[1430,246,735,1.18],[2300,246,735,1.18],[2690,246,735,1.18,0,0]]),
  ],
  deepsea: [
    floating(circle(0,0,78,'#7ee1f54d','#aff5ff')+line('M-52-12Q-46-46-14-54','#edffff',9), [[270,1100,867,.32,0,0],[720,1080,746,.68],[1310,1035,638,.97],[1780,901,603,1],[1940,898,603,.19,0,0]]),
    ...[[915,575],[1000,610],[943,690],[865,668],[1003,521]].map(([x,y],i)=>floating(droplet(),[[1750,910,614,.25,0,0],[1900,x,y,.4,i*36],[2350,x+12,y+40,.2,90,0]])),
  ],
  snowy: [
    floating(circle(0,0,64,'#f9feff','#8cadc2')+path('M-61 16Q5 56 55 16Q36 64 5 65Q-39 65-61 16Z','#c3e0ed')+circle(-18,-16,10,'#deeffa'), [[350,318,1005,.36,0,0],[770,366,1006,.65,140],[1380,558,1013,.93,340],[2250,1015,1004,1.04,740],[2650,1109,1006,.82,860,0]]),
    ...dotTrail(['#f1fbff'],[[345,1010],[464,1030],[610,1025],[782,1013]],970,220),
  ],
  blaze: [
    still(ellipse(0,0,65,23,'#524654','#975837')+path('M-59-9L-25-34L36-32L60-3Q0 24-59-9Z','#90553c'),1020,914,460,2510),
    floating(flame(),[[760,1020,891,.12,0,0],[1140,1020,862,.58,-8],[1450,1020,830,1.08,7],[1830,1020,846,.83,-5],[2300,1020,870,.36,0,.7],[2550,1020,885,.12,0,0]]),
  ],
  party: [
    floating(path('M-33 60L-20-67L62-8Z','#d784a1','#7b4768',6)+line('M-23 12L24-36M-28 40L46-22','#ffde99',10),[[400,275,875,.7,-22,0],[810,263,738,.94,-11],[1100,263,735,1.06,8],[1440,280,810,.78,-22],[2230,282,850,.65,-24,0]]),
    ...Array.from({length:11},(_,i)=>floating(path('M-12-20H12V20H-12Z',confetti[i%confetti.length]),[[850+i*24,260,722,.7,i*23,0],[1190+i*26,155+i*28,473-(i%3)*85,.85,i*80],[2110+i*46,151+i*33,1016,.68,i*146,0]])),
  ],
  melting: [
    ...[0,1,2].flatMap(i=>[
      still(lamp(false),918+i*91,1022,440+i*145,2770,.64),
      still(lamp(true),918+i*91,1022,1330+i*265,2770,.64),
    ]),
    floating(star('#ffdf93'),[[1090,1080,835,.55,0,0],[1390,923,994,.72],[1790,1020,993,.52],[2040,1103,993,.65],[2300,1100,963,.32,40,0]]),
  ],
  sick: [
    floating(path('M-54-60Q2-76 68-46L49 41Q12 24-30 58L-78 19Z','#fffef5','#9faeba',6)+line('M-58-49Q-1-8 40-33M-32 36Q3-19 47-8','#cbd6df',6),[[340,249,827,.48,-15,0],[620,486,687,.8,-18],[910,630,661,.97,9],[1010,606,678,.85,-14],[1280,467,737,.75,8],[1930,265,845,.56,-8,0]]),
    ...dotTrail(['#e6f5fa'],[[880,694],[991,657],[1030,693]],890,40),
  ],
  ghost: [
    floating(ghost('#e4ebff'),[[440,390,972,.4,0,0],[760,293,873,.59,-14],[1140,249,665,.85,11],[1590,256,632,.84,-8],[2260,365,840,.48,12,0]]),
    floating(ghost('#c6d8fa'),[[790,922,960,.4,0,0],[1220,1015,819,.63,9],[1630,1084,680,.89,-9],[2020,1039,645,.82,11],[2520,915,809,.52,0,0]]),
  ],
  glitch: [
    ...[0,1,2,3].map(i=>floating(path('M-38-15H39V15H-38Z',i%2?'#85e4ec':'#e99de3')+path('M21-15H39V15H21Z','#24375c'),[[320+i*100,980+i*42,460+i*87,.58,0,0],[410+i*100,1077-i*13,470+i*87,.95],[790+i*165,1077-i*13,470+i*87,.95],[855+i*165,1034,555+i*32,.95],[1720,1034,555+i*32,1.07],[1880,1034,555+i*32,.23,0,0]])),
  ],
  focused: [
    floating(path('M-107 18L-106-25Q-26-47 99-26V18Q15 6-107 18Z','#faf4d6','#84745d',7)+line('M-72-17Q0-29 48-17','#a8b9c4',6),[[470,0,-132,1,0,0],[790,0,-152,1],[1250,-6,-212,1,-13],[1580,-4,-173,1,12,1,.65],[1820,1,-141,1,0,0,.35]]),
  ],
  love: [
    floating(heart,[[520,742,677,.23,-10,0],[810,855,640,.55,14],[1240,988,530,.86,-13],[1640,1129,427,1.03,17],[2160,1150,336,.8,28,0]]),
    floating(heart,[[950,723,692,.18,0,0],[1320,814,705,.42,-13],[1810,1010,619,.51,13],[2300,1100,555,.4,20,0]]),
  ],
  starstruck: [
    still(line('M0 0L80-74','#c0935d',7),840,303,730,2570),
    still(line('M0 0L105 34','#c0935d',7),920,229,1050,2570),
    still(line('M0 0L54-126','#c0935d',7),1025,263,1390,2570),
    ...[[840,303],[920,229],[1025,263],[1079,137]].map(([x,y],i)=>still(star(),x,y,500+i*315,2630,1)),
  ],
  champion: [
    floating(path('M-78-37Q-13-60 63-29L79 29Q24 61-69 42Z','#e3abc0','#9f728d',6)+line('M-57-28Q-1-46 47-23','#fff1e2',9),[[490,262,624,.7,-15,0],[920,281,400,.72,-17],[1310,419,221,.86,21],[1700,558,212,.72,-12],[2200,461,321,.5,-15,0]]),
    ...dotTrail(['#fff4b8'],[[434,213],[566,151],[664,148]],1280,140),
  ],
  sleepy: [
    floating(ellipse(0,0,66,56,'#ebeff996','#8589a9')+line('M-38-13Q-30-29-10-31','#ffffff',8),[[330,747,667,.22,-5,0],[860,785,669,.71,0,.86],[1490,810,679,1.04,10,.96],[1900,799,677,.68,-3,.8],[2180,821,667,1.1,2],[2240,821,667,.26,12,0]]),
    ...dotTrail(['#e9e7ff'],[[862,660],[806,606],[812,726]],2180,30),
  ],
  rainy: [
    ...[0,1,2].map(i=>floating(droplet(),[[460+i*170,245+i*33,417,.63,0,0],[930+i*170,240+i*15,754,.53,4],[1080+i*170,241+i*16,785,.2,0,0]])),
    floating(line('M-94 12Q0-137 94 12','#ea939b',15)+line('M-79 17Q0-107 79 17','#f0cd85',13)+line('M-65 24Q0-81 65 24','#82bfba',11),[[1390,236,753,.32,0,0],[1840,236,699,.87],[2270,247,670,1.05],[2720,260,632,1,0,0]]),
  ],
  'tai-chi': [
    floating(path('M-106 24C-57 84 64 76 104-21C55 25-20 31-106 24Z','#27343c','#778487',4),[[430,320,857,.35,-15,0],[1010,426,913,.87,15],[1700,729,895,1.04,39],[2330,937,794,.82,-11],[2920,903,817,.24,-39,0]]),
    floating(path('M-106 24C-57 84 64 76 104-21C55 25-20 31-106 24Z','#fff3db','#98a7a2',4),[[430,960,843,.35,165,0],[1010,846,824,.87,195],[1700,553,835,1.04,219],[2330,324,934,.82,169],[2920,357,909,.24,141,0]]),
  ],
  porcelain: [
    still(tile,1031,813,340,2530,1.08),
    floating(pencil,[[520,1033,672,.62,-18,0],[900,1027,756,.92,-9],[1340,1111,835,.88,53],[1850,1047,846,.75,21],[2230,1090,703,.62,3,0]]),
    floating(shape(0,0,flower('#6e9fc9','#233b68'),14),[[910,1033,813,.17,0,0],[1740,1033,813,.75],[2240,1033,813,.75],[2530,1033,813,.75,0,0]]),
  ],
  jade: [
    floating(coin,[[410,985,836,.42,-21,0],[980,976,702,.67,17],[1480,1045,584,.84,74,1,.48],[1860,1087,622,.83,108],[2360,1018,771,.65,166],[2750,992,820,.35,212,0]]),
    ...dotTrail(['#c9f4ce'],[[1031,661],[1136,572],[1069,529]],1330,130),
  ],
  kintsugi: [
    still(tile,261,793,340,2670,1.15),
    still(line('M-79-51L-25-21L-43 13L20 3L40 37L79 56','#5a5166',12),261,793,380,2680,1.1),
    floating(line('M-79-51L-25-21L-43 13L20 3L40 37L79 56','#f1be59',8),[[1020,261,793,.16,-23,0],[1350,261,793,.61,-7,.8],[1690,261,793,1.1],[2390,261,793,1.1],[2670,261,793,1.1,0,0]]),
    ...dotTrail(['#fff1b8'],[[220,754],[285,806],[329,835]],1430,150),
  ],
  'early-supporter': dotTrail(['#fff0af'],[[743,113],[675,104],[550,120]],1000,230),
  'plum-blossom': [
    floating(sprig+shape(45,-37,flower('#f4bacb'),18),[[370,1079,492,.65,-30,0],[790,1023,516,.87,-18],[950,1060,499,.87,6],[1080,1038,516,.87,-16],[1670,1068,510,.86,-13],[2420,1105,510,.62,5,0]]),
    ...[0,1,2,3].map(i=>floating(circle(0,0,16,'#f5fbff','#9ab5d2'),[[920+i*100,1031,524,.81,0,0],[1190+i*120,1011+i*37,620,.76],[2220+i*75,984+i*35,992,.5,90,0]])),
  ],
  jasmine: [
    ...[0,1,2].map(i=>floating(line('M-33 73C46 31-57-12 17-47Q52-62 27-87',i%2?'#fff7cd':'#e3efd0',11),[[550+i*230,1013,637,.42,-14,0],[1140+i*230,929,482,.73,-26,.9],[1610+i*230,844,363,1.08,-29,0]])),
    still(shape(0,0,flower('#fffdf0','#ddbc71')),1040,672,450,2570,.68),
  ],
  camellia: [
    still(shape(0,0,leaf('#4b805d'),-17)+shape(54,-4,leaf('#6a9560'),30),1008,802,400,2610),
    floating(flower('#c65462','#ffe6a7'),[[490,1025,784,.21,0,0],[980,1027,755,.56,-36],[1380,1007,718,1.14,-74],[1990,1027,747,1.1,-95],[2590,1063,790,.74,-110,0]]),
    floating(flower('#ea8997','#ffe5ab',37),[[950,1027,755,.12,0,0],[1380,1007,718,.64,-20],[1990,1027,747,.62,-11],[2590,1063,790,.42,-15,0]]),
  ],
  magnolia: [
    floating(shape(-40,6,leaf('#8db981'),19)+shape(26,3,leaf('#709365'),-21),[[440,1030,827,.48,10,0],[830,1035,786,.88,0],[1690,1025,799,.87,-11],[2240,1035,810,.58,18,0]]),
    floating(droplet('#d9edf4'),[[410,1035,437,.46,3,0],[710,1035,570,.56,2],[900,1035,749,.56,0],[1450,1024,757,.6,-7],[1730,1091,565,.6,37],[2120,1139,642,.33,130,0]]),
  ],
  orchid: [
    floating(butterfly,[[260,1135,367,.81,-23,0],[590,1018,331,.78,-42,1,.66],[870,1080,403,.78,34,1,.43],[1120,1030,508,.75,-8],[1510,1019,741,.65,9,1,.75],[1960,1019,741,.65,9,1,.45],[2260,1087,507,.73,-28],[2750,1157,352,.6,19,0]]),
  ],
  osmanthus: [
    still(path('M-80-13H80Q67 61 1 66Q-66 60-80-13Z','#b67b50','#734b43',7)+ellipse(0,-11,80,20,'#e6b483','#865b4c'),239,862,560,2650,.9),
    ...[0,1,2,3,4].map(i=>floating(flower('#f6c566','#fff3b5'),[[550+i*120,178+i*23,515,.27,0,0],[930+i*100,209+i*11,704,.36,i*30],[1240+i*100,211+i*11,847,.36,i*66],[2020,211+i*11,847,.36,i*66],[2590,247+i*11,858,.3,i*66,0]])),
  ],
  crabapple: [
    ...[0,1].map(i=>floating(circle(0,0,42,i?'#dc7677':'#e88e91','#854454')+line('M3-38Q-3-66 16-74','#655b4b',8)+shape(33,-64,leaf(),-13),[[400+i*220,243,867,.62,-20,0],[810+i*220,376,901,.72,40],[1030+i*220,542,994,.76,110],[1260+i*220,722,895,.76,182],[1640+i*220,928,1000,.72,248],[2040+i*220,1051,960,.64,280],[2410+i*130,1130,1003,.49,350,0]])),
  ],
  peony: [
    floating(fanEdge,[[410,265,805,.65,-35,0,.22],[830,255,735,.83,-24,1,.38],[1160,244,653,1.04,-12],[1460,232,609,.99,12],[1830,245,695,1,27],[2210,265,741,.74,-22,1,.57],[2600,268,796,.68,-35,0,.22]]),
  ],
  'white-lotus': [
    ...[0,1,2].map(i=>floating(ellipse(0,0,109,30,'none','#9acbc7'),[[620+i*230,632,1035,.42,0,0],[885+i*230,632,1035,.95,0,.8],[1610+i*230,632,1035,1.9,0,0]])),
    floating(path('M0 50Q-78 61-117-17Q-61-18-36 6Q-65-42-36-79Q-14-56 0-13Q14-56 36-79Q65-42 36 6Q61-18 117-17Q78 61 0 50Z','#faf4ec','#a68c9e',7)+path('M-23 37Q0-27 23 37Z','#f8dbaa'),[[690,631,1040,.35,0,0],[1070,631,1002,.63,-8],[1810,632,911,1,-4],[2350,632,914,.99,6],[2900,632,1010,.55,0,0]]),
  ],
  'tree-peony': [
    still(path('M-76-41H76L54 54H-54Z','#c78065','#784f50',8)+ellipse(0,-42,76,21,'#795952','#a16556'),1027,1040,520,2900,.87),
    floating(droplet('#bee4eb'),[[530,944,788,.4,0,0],[790,982,872,.46,13],[1050,1027,995,.3,17,0]]),
    floating(line('M0 64Q-21-15 0-106','#53765b',10)+shape(-13,-13,leaf(),-30)+shape(27,-42,leaf(),20)+shape(0,-111,flower('#db8cac','#f9d18e'),19),[[990,1027,969,.16,0,0],[1340,1027,961,.52,-5],[1930,1027,941,1.02,6],[2450,1027,941,1.03,-3],[2910,1027,943,.98,0,0]]),
  ],
  'spider-lily': [
    floating(line('M-106 64Q43 68 51-6Q58-69-9-55Q-88-43-43-112','#a93b58',18)+line('M-108 52Q42 56 43-5Q49-64-9-54','#ee97a2',7),[[460,265,857,.44,-55,0],[970,233,666,.76,-28],[1470,247,430,1.08,32],[1880,209,460,1.01,64],[2560,217,667,.71,126,0]]),
    floating(line('M-106 64Q36 20 54-12Q74-49 27-84','#d96f81',15),[[1190,1020,951,.51,0,0],[1510,1048,843,.82,-42],[1950,1101,664,.91,-95],[2630,1134,520,.66,-130,0]]),
  ],
};

// One paused clock drives both the mascot and the props across app and web.
export function withHomeAction(rig, host, look) {
  const art = homeActionArt[look];
  if (!art) return rig;
  let layer;
  let pieces;
  const halo = look === 'early-supporter' ? host.querySelector('[data-accessory="halo"]') : null;
  let haloTransform = null;
  return { render(pose, ...args) {
    // Restore the original halo before its own idle renderer draws this frame.
    if (halo && haloTransform !== null) {
      halo.setAttribute('transform', haloTransform);
      haloTransform = null;
    }
    rig.render(pose, ...args);
    const time = pose.homeActionTime;
    if (time == null) {
      if (layer) layer.setAttribute('visibility', 'hidden');
      return;
    }
    if (!layer) {
      const svg = host.querySelector('svg');
      layer = document.createElementNS(svg.namespaceURI, 'g');
      layer.dataset.homeAction = look;
      layer.setAttribute('aria-hidden', 'true');
      layer.setAttribute('pointer-events', 'none');
      layer.innerHTML = art.map(([svg]) => `<g>${svg}</g>`).join('');
      pieces = [...layer.children];
      const anchor = look === 'focused' ? svg.querySelector('[data-accessory="focus-notebook"] > g') : svg;
      (anchor || svg).append(layer);
    }
    layer.setAttribute('visibility', 'visible');
    if (halo && time > 420 && time < 2360) {
      haloTransform = halo.getAttribute('transform') || '';
      const rise = Math.sin(Math.PI * (time - 420) / 1940) ** 2;
      halo.setAttribute('transform', `translate(0 ${-75 * rise}) rotate(${rise * 13 * Math.sin(time / 220)} 630 151) ${haloTransform}`);
    }
    for (const [index, [, frames]] of art.entries()) drawProp(pieces[index], frames, time);
  } };
}

function drawProp(node, frames, time) {
  const nextIndex = frames.findIndex(([start]) => start >= time);
  if (nextIndex < 1) {
    node.setAttribute('opacity', '0');
    return;
  }
  const [start, fromX, fromY, fromScale = 1, fromAngle = 0, fromAlpha = 1, fromSquash = 1] = frames[nextIndex-1];
  const [end, toX, toY, toScale = 1, toAngle = 0, toAlpha = 1, toSquash = 1] = frames[nextIndex];
  const progress = (time-start)/(end-start);
  const ease = progress*progress*(3-2*progress);
  const mix = (from, to) => from+(to-from)*ease;
  const scale = mix(fromScale,toScale);
  node.setAttribute('transform', `translate(${mix(fromX,toX)} ${mix(fromY,toY)}) rotate(${mix(fromAngle,toAngle)}) scale(${scale} ${scale*mix(fromSquash,toSquash)})`);
  node.setAttribute('opacity', String(mix(fromAlpha,toAlpha)));
}
