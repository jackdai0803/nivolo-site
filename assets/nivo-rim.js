// The coat palettes also drive the rim in native/Nivolo/UI/NivoRim.swift.
const rims = {
  "classic": ["#FFF5D9", "#D9B36F"],
  "porcelain": ["#C8E5FF", "#5688CE"],
  "jade": ["#82EFBE", "#21946D"],
  "kintsugi": ["#FFDF83", "#BD852F"],
  "gold": ["#FBE7E5", "#B8AFD9"],
  "tai-chi": ["#EEEDE0", "#98AAA8"],
  "snowy": ["#DCFAFF", "#75CAFF"],
  "rainy": ["#ABCBD5", "#558091"],
  "blaze": ["#FFAA36", "#F04718"],
  "sleepy": ["#CAC2FF", "#847BC4"],
  "focused": ["#93BEFF", "#417DE8"],
  "love": ["#FFABD6", "#DC639F"],
  "sick": ["#DAEA95", "#86A75C"],
  "party": ["#E4A0FF", "#A356F5"],
  "starstruck": ["#FFD181", "#E58184"],
  "champion": ["#FFDA78", "#70AFAF"],
  "ghost": ["#D5EBFF", "#90A0DB"],
  "glitch": ["#5EFFDE", "#F35CC9"],
  "anubis": ["#F1C467", "#B28C59"],
  "horus": ["#90CDF2", "#438CC9"],
  "athena": ["#D5CB8C", "#88996D"],
  "poseidon": ["#9CF0D9", "#38A89F"],
  "artemis": ["#E1E8ED", "#85B7AB"],
  "apollo": ["#FFDC79", "#EFA254"],
  "zeus": ["#FFF6AD", "#9FB7EE"],
  "medusa": ["#B5DF85", "#589D6F"],
  "hades": ["#C9A0DC", "#8C599F"],
  "plum-blossom": ["#F3B3CB", "#B46289"],
  "jasmine": ["#FFF7CA", "#BCCC90"],
  "camellia": ["#FF9B88", "#C4575A"],
  "white-lotus": ["#EFF8DB", "#87C9BE"],
  "tree-peony": ["#EF91BD", "#A94A83"],
  "magnolia": ["#F8EAFA", "#BBA2CF"],
  "orchid": ["#C2DBCE", "#6FA496"],
  "osmanthus": ["#F8DB94", "#D5A14E"],
  "crabapple": ["#FFD1B0", "#E99187"],
  "peony": ["#EFBFD4", "#C590B4"],
  "spider-lily": ["#FF8088", "#B44063"],
  "hearthside": ["#C1D9F1", "#7393C3"],
  "sproutling": ["#C7EC97", "#79BC79"],
  "sunsplash": ["#84F1D6", "#34B8C6"],
  "maplewood": ["#FFB16E", "#CE6350"],
  "ink-sweep": ["#D6E7F8", "#8881B5"],
  "early-supporter": ["#F3D48A", "#85BB91"],
};

let nextId = 0;

export function applyNivoRim(svg, appearance) {
  // The approved Deep-Sea renderer already supplies its cyan-to-violet edge.
  if (appearance === 'deepsea' || !svg) return;
  const motion = svg.querySelector('[data-part="motion"]');
  const defs = svg.querySelector('defs');
  if (!motion || !defs) return;

  const [top, base] = rims[appearance] ?? rims.classic;
  const channel = (hex, start) => Number.parseInt(hex.slice(start, start + 2), 16);
  const mid = '#' + [1, 3, 5].map(start => {
    const a = channel(top, start), b = channel(base, start);
    return Math.round(a + (b - a) * .42).toString(16).padStart(2, '0');
  }).join('');
  const gradient = '<svg xmlns="http://www.w3.org/2000/svg" width="1254" height="1254">'
    + `<linearGradient id="g" x2="0" y2="1"><stop stop-color="${top}"/><stop offset=".55" stop-color="${mid}"/><stop offset="1" stop-color="${base}"/></linearGradient>`
    + '<path fill="url(#g)" d="M0 0h1254v1254H0z"/></svg>';
  const id = `nivo-rim-${++nextId}`;
  // Follow the same expansion and soft falloff as Deep-Sea's moving silhouette.
  defs.insertAdjacentHTML('beforeend', `
    <filter id="${id}" filterUnits="userSpaceOnUse" x="-160" y="-160" width="1574" height="1574" color-interpolation-filters="sRGB">
      <feMorphology in="SourceAlpha" operator="dilate" radius="4" result="expanded"/>
      <feGaussianBlur in="expanded" stdDeviation="2" result="edge"/>
      <feGaussianBlur in="expanded" stdDeviation="20" result="soft"/>
      <feComponentTransfer in="soft" result="bloom"><feFuncA type="linear" slope="1.8"/></feComponentTransfer>
      <feMerge result="light"><feMergeNode in="bloom"/><feMergeNode in="edge"/></feMerge>
      <feImage x="0" y="0" href="data:image/svg+xml,${encodeURIComponent(gradient)}" width="1254" height="1254" result="tint"/>
      <feComposite in="tint" in2="light" operator="in" result="rim"/>
      <feMerge><feMergeNode in="rim"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>`);
  motion.setAttribute('filter', `url(#${id})`);
}
