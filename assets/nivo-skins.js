//#region src/nivoRig.js
var EYES = [{
	name: "left",
	cx: 489,
	cy: 604,
	rx: 94,
	ry: 98
}, {
	name: "right",
	cx: 799,
	cy: 511,
	rx: 98,
	ry: 98
}];
var clamp$1 = (n, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, n));
var ease = (n) => {
	const x = clamp$1(n);
	return x * x * (3 - 2 * x);
};
var splashWinkCrease = "M-21.6 2 Q-3.6 -12 21 1 M17.4 1 l6 -4";
var splashWinkCheek = "M12 12 q5.4 3 9 -1";
var ellipse = (e, attrs = "") => `<ellipse cx="${e.cx}" cy="${e.cy}" rx="${e.rx}" ry="${e.ry}" ${attrs}/>`;
var [shoulderStart, shoulderControl, shoulderEnd] = [
	[252, 640],
	[252, 710],
	[297, 780]
];
var leftTip = `M0 ${shoulderStart[1]} H${shoulderStart[0]} Q${shoulderControl.join(" ")} ${shoulderEnd.join(" ")} C316 810 318 860 333 888 C334 890 333 894 330 898 H0 Z`;
var rightTip = "M985 640 H1254 V910 H934 C961 852 984 737 985 640 Z";
var leftWing = "M310 755 C290 752 257 772 229 803 C204 828 192 853 211 875 C231 900 275 902 310 884 C335 869 349 843 344 811 C339 783 325 762 310 755 Z";
var rightWing = "M969 716 C993 721 1023 757 1045 795 C1065 828 1075 852 1057 871 C1036 892 995 882 964 866 C936 851 927 821 933 785 C937 751 950 725 969 716 Z";
var NIVO_FRAME = {
	x: 90,
	y: 40,
	size: 1120
};
function keeperLidPath(closure, happy) {
	const top = -145 + 168 * closure;
	const bottom = 145 - 119 * closure;
	const curve = (22 - 57 * happy) * closure;
	const rounding = 1 - closure;
	return `M-140 ${top} Q0 ${top + curve - 22 * rounding} 140 ${top}
    L140 ${bottom} Q0 ${bottom + curve + 14 * rounding} -140 ${bottom}Z`;
}
var deepSeaBake = null;
var bakedDeepSea = null;
var OCEAN_GRADIENT = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1254' height='1254'%3E%3Cdefs%3E%3ClinearGradient id='g' x2='0' y2='1'%3E%3Cstop stop-color='%2352eaff'/%3E%3Cstop offset='.55' stop-color='%2328bbff'/%3E%3Cstop offset='1' stop-color='%23b067ff'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath fill='url(%23g)' d='M0 0h1254v1254H0z'/%3E%3C/svg%3E";
async function rasterize(svg) {
	const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)], { type: "image/svg+xml" }));
	try {
		const image = new Image();
		image.src = url;
		await image.decode();
		const canvas = document.createElement("canvas");
		canvas.width = canvas.height = 1254;
		canvas.getContext("2d").drawImage(image, 0, 0, 1254, 1254);
		const blob = await new Promise((resolve, reject) => canvas.toBlob((b) => b ? resolve(b) : reject(/* @__PURE__ */ new Error("bake")), "image/png"));
		return URL.createObjectURL(blob);
	} finally {
		URL.revokeObjectURL(url);
	}
}
function prepareDeepSea(source) {
	deepSeaBake ??= (async () => {
		const sourceImage = new Image();
		sourceImage.src = source;
		await sourceImage.decode();
		const sourceCanvas = document.createElement("canvas");
		sourceCanvas.width = sourceImage.naturalWidth;
		sourceCanvas.height = sourceImage.naturalHeight;
		sourceCanvas.getContext("2d").drawImage(sourceImage, 0, 0);
		const png = sourceCanvas.toDataURL("image/png");
		const host = document.createElement("div");
		createRig(host, png, "deepsea-bake", "Nivo", "deepsea", { live: true });
		const svg = host.querySelector("svg");
		svg.querySelector("[data-part=\"SparkleBurst\"]").remove();
		svg.setAttribute("viewBox", "0 0 1254 1254");
		svg.setAttribute("width", "1254");
		svg.setAttribute("height", "1254");
		svg.querySelector("[data-deepsea-halo]").removeAttribute("filter");
		bakedDeepSea = await rasterize(svg);
		return bakedDeepSea;
	})().catch(() => null);
	return deepSeaBake;
}
function createRig(container, source, id, label, appearance = "classic", { live = false } = {}) {
	const deepsea = appearance === "deepsea";
	const keeper = appearance === "melting";
	const artwork = source;
	const eyes = EYES;
	const leftCut = leftTip;
	const rightCut = rightTip;
	const leftWindow = leftWing;
	const rightWindow = rightWing;
	const beakWindow = "M574 661 Q565 621 600 592 Q661 546 739 595 L737 632 Q737 714 660 716 Q612 710 591 665 Z";
	const image = (attrs = "") => `<use href="#${id}-art" ${attrs}/>`;
	const mask = (name, cuts) => `<mask id="${id}-${name}" maskUnits="userSpaceOnUse" x="0" y="0" width="1254" height="1254" style="mask-type:luminance"><rect width="1254" height="1254" fill="white"/>${cuts}</mask>`;
	const { x, y, size } = NIVO_FRAME;
	container.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${size} ${size}" role="img" aria-label="${label}">
    <defs>
      ${deepsea ? `<filter id="${id}-outer-glow" filterUnits="userSpaceOnUse" x="-160" y="-160" width="1574" height="1574" color-interpolation-filters="sRGB">
        <!-- Keep the halo on the moving silhouette before and after its coat is cached. -->
        <feMorphology in="SourceAlpha" operator="dilate" radius="4" result="expanded"/>
        <feGaussianBlur in="expanded" stdDeviation="2" result="rim"/>
        <feGaussianBlur in="expanded" stdDeviation="20" result="soft"/>
        <feComponentTransfer in="soft" result="halo"><feFuncA type="linear" slope="1.8"/></feComponentTransfer>
        <feMerge result="light"><feMergeNode in="halo"/><feMergeNode in="rim"/></feMerge>
        <feImage href="${OCEAN_GRADIENT}" x="0" y="0" width="1254" height="1254" result="colour"/>
        <feComposite in="colour" in2="light" operator="in" result="outer-light"/>
        <feMerge><feMergeNode in="outer-light"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>` : ""}
      <filter id="${id}-ocean-light" x="-15%" y="-15%" width="130%" height="130%" color-interpolation-filters="sRGB">
        <feMorphology in="SourceAlpha" operator="erode" radius="2" result="core"/>
        <feMorphology in="SourceAlpha" operator="dilate" radius="2" result="edge"/>
        <feComposite in="edge" in2="core" operator="out" result="hard-ring"/>
        <feGaussianBlur in="hard-ring" stdDeviation=".7" result="ring"/>
        <feImage href="${OCEAN_GRADIENT}" x="0" y="0" width="1254" height="1254" result="gradient"/>
        <feComposite in="gradient" in2="ring" operator="in" result="rim-soft"/>
        <feComponentTransfer in="rim-soft" result="rim"><feFuncA type="linear" slope="1.5"/></feComponentTransfer>
        <feComposite in="rim" in2="SourceAlpha" operator="in" result="rim-inside"/>
        <!-- Reflected ocean light sits just inside the moving silhouette. -->
        <feMorphology in="SourceAlpha" operator="erode" radius="18" result="inner-core"/>
        <feComposite in="SourceAlpha" in2="inner-core" operator="out" result="inner-edge"/>
        <feGaussianBlur in="inner-edge" stdDeviation="12" result="inner-soft"/>
        <feComposite in="gradient" in2="inner-soft" operator="in" result="inner-colour"/>
        <feComposite in="inner-colour" in2="SourceAlpha" operator="in" result="inner-clipped"/>
        <feComponentTransfer in="inner-clipped" result="reflected-light"><feFuncA type="linear" slope=".3"/></feComponentTransfer>
        <!-- The real white face supplies its own cyan edge, including the eye rims. -->
        <feColorMatrix in="SourceGraphic" type="luminanceToAlpha" result="face-luminance"/>
        <feComponentTransfer in="face-luminance" result="face"><feFuncA type="discrete" tableValues="0 0 0 0 0 0 0 0 1 1"/></feComponentTransfer>
        <feImage href="data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1254" height="1254"><g fill="white">${eyes.map((e) => ellipse(e)).join("")}<path d="${beakWindow}"/></g></svg>`)}" x="0" y="0" width="1254" height="1254" result="face-features"/>
        <feComposite in="face" in2="face-features" operator="arithmetic" k2="1" k3="1" result="face-filled"/>
        <feMorphology in="face-filled" operator="dilate" radius="9" result="face-wide"/>
        <feMorphology in="face-filled" operator="erode" radius="5" result="face-core"/>
        <feComposite in="face-wide" in2="face-core" operator="out" result="face-edge"/>
        <feGaussianBlur in="face-edge" stdDeviation="10" result="face-soft"/>
        <feFlood flood-color="#65e1ff" flood-opacity=".48" result="face-colour"/>
        <feComposite in="face-colour" in2="face-soft" operator="in" result="face-glow"/>
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="reflected-light"/><feMergeNode in="face-glow"/><feMergeNode in="rim-inside"/></feMerge>
      </filter>
      <image id="${id}-art" href="${artwork}" width="1254" height="1254"/>
      <clipPath id="${id}-perch-edge" clipPathUnits="userSpaceOnUse"><rect width="1254" height="798"/></clipPath>
      <clipPath id="${id}-beak-window"><path d="${beakWindow}"/></clipPath>
      <clipPath id="${id}-left-wing"><path d="${leftWindow}"/></clipPath>
      <clipPath id="${id}-right-wing"><path d="${rightWindow}"/></clipPath>
      <clipPath id="${id}-tail-tip"><path d="M0 902H332L548 1190H0Z"/></clipPath>
      <clipPath id="${id}-torso"><path d="M0 0H1254V1254H0V1190H546L330 902H0Z"/></clipPath>
      ${eyes.map((e) => `<clipPath id="${id}-${e.name}-eye">${ellipse(e)}</clipPath>`).join("")}
      ${keeper ? eyes.map((eye) => `<clipPath id="${id}-${eye.name}-keeper-lids" clipPathUnits="userSpaceOnUse">
        <path data-part="${eye.name}-keeper-lids" transform="translate(${eye.cx} ${eye.cy}) rotate(-17)" d="${keeperLidPath(0, 0)}"/>
      </clipPath>`).join("") : ""}
      ${mask("body-mask", `<path d="${leftCut}" fill="black" stroke="white" stroke-width="0"/><path d="${rightCut}" fill="black" stroke="white" stroke-width="0"/>`)}
    </defs>
    <g class="character" data-part="motion">${deepsea ? `<g data-deepsea-halo filter="url(#${id}-outer-glow)"><g filter="url(#${id}-ocean-light)">` : ""}
      <g data-part="left-flipper">${image(`clip-path="url(#${id}-left-wing)"`)}</g>
      <g data-part="right-flipper">${image(`clip-path="url(#${id}-right-wing)"`)}</g>
      <!-- The torso covers rotating roots; the original white face lives here. -->
      <g data-part="body"><g data-part="tail">${image(`clip-path="url(#${id}-tail-tip)"`)}</g>
        <g clip-path="url(#${id}-torso)">${image(`mask="url(#${id}-body-mask)"`)}</g></g>
      ${eyes.map((e) => `<g data-part="${e.name}-eye-assembly">
        ${ellipse(e, `fill="#ffffff"`)}
        <g data-part="${e.name}-eye"${keeper ? ` clip-path="url(#${id}-${e.name}-keeper-lids)"` : ""}>${image(`clip-path="url(#${id}-${e.name}-eye)"`)}</g>
        <path data-part="${e.name}-lid" fill="none" stroke="#111111" stroke-width="16" stroke-linecap="round" opacity="0" transform="translate(${e.cx} ${e.cy}) rotate(-17)" d="M-59 8 Q0 38 59 8"/>
        ${e.name === "right" ? `<g data-part="wink-crease" transform="translate(${e.cx} ${e.cy}) rotate(-17) scale(${e.rx / 30})" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0">
          <path d="${splashWinkCrease}" stroke-width="4.2"/><path d="${splashWinkCheek}" stroke-width="1.8" opacity=".32"/>
        </g>` : ""}
      </g>`).join("")}
      <!-- Every appearance keeps Classic’s original beak and highlights. -->
      <g data-part="beak">${image(`clip-path="url(#${id}-beak-window)"`)}</g>
    ${deepsea ? "</g></g>" : ""}</g>
    <g data-part="SparkleBurst" fill="${deepsea ? "#9ae7ed" : "#f5bb43"}" opacity="0" aria-hidden="true">
      ${[
		[228, 365],
		[1e3, 320],
		[1100, 635],
		[210, 665],
		[350, 215],
		[1030, 960]
	].map(([x, y], i) => `<path data-sparkle="${i}" data-x="${x}" data-y="${y}" d="M0 -16 Q3 -3 14 0 Q3 3 0 16 Q-3 3 -14 0 Q-3 -3 0 -16Z" transform="translate(${x} ${y})"/>`).join("")}
    </g>
  </svg>`;
	if (deepsea) applyClassicCoat(container.querySelector("svg"), id, ["#070e27", "#0a1231"], `
    <defs><radialGradient id="${id}-ocean-depth" cx=".48" cy=".65" r=".43"><stop stop-color="#2459b8" stop-opacity=".8"/><stop offset=".48" stop-color="#194391" stop-opacity=".7"/><stop offset="1" stop-color="#13347a" stop-opacity="0"/></radialGradient></defs>
    <rect width="1254" height="1254" fill="url(#${id}-ocean-depth)"/>`);
	const nodes = Object.fromEntries([...container.querySelectorAll("[data-part]")].map((el) => [el.dataset.part, el]));
	const sparkles = [...container.querySelectorAll("[data-sparkle]")];
	let previousPose;
	const useBaked = (art) => {
		const svg = container.querySelector("svg");
		const wrapper = svg?.querySelector(`[filter="url(#${id}-ocean-light)"]`);
		const artImage = svg?.querySelector(`[id="${id}-classic-source"]`);
		if (!wrapper || !artImage) return;
		wrapper.removeAttribute("filter");
		svg.querySelector(`g[id="${id}-art"]`)?.remove();
		artImage.id = `${id}-art`;
		artImage.setAttribute("href", art);
		for (const use of svg.querySelectorAll(`use[href="#${id}-classic-source"]`)) use.setAttribute("href", `#${id}-art`);
	};
	if (deepsea && !live) if (bakedDeepSea) useBaked(bakedDeepSea);
	else prepareDeepSea(source).then((result) => {
		if (result) useBaked(result);
	});
	return {
		render(pose) {
			const previous = previousPose;
			previousPose = { ...pose };
			if (!previous || [
				"x",
				"y",
				"rotate",
				"sx",
				"sy"
			].some((key) => pose[key] !== previous[key])) {
				const transform = `translate(${pose.x} ${pose.y}) translate(635 650) rotate(${pose.rotate}) scale(${pose.sx} ${pose.sy}) translate(-635 -650)`;
				nodes.motion.setAttribute("transform", transform);
				nodes.SparkleBurst.setAttribute("transform", transform);
			}
			if (!previous || pose.peek !== previous.peek) nodes.body.setAttribute("clip-path", pose.peek ? `url(#${id}-perch-edge)` : "none");
			const bend = pose.steadyTail ? 0 : clamp$1(-pose.y * .0018 + (pose.left - pose.right) * .0012, -.2, .24);
			if (!previous || previous.steadyTail !== pose.steadyTail || previous.y !== pose.y || previous.left !== pose.left || previous.right !== pose.right) nodes.tail.setAttribute("transform", `matrix(1 ${bend} 0 ${1 - .75 * bend} 0 ${344.5 * bend})`);
			for (const [side, x, y] of [[
				"left",
				320,
				815
			], [
				"right",
				965,
				785
			]]) {
				const lift = side + "Y";
				if (previous && pose[side] === previous[side] && pose[lift] === previous[lift] && pose.peek === previous.peek && pose.waveReach === previous.waveReach) continue;
				const reach = pose.peek ? ` translate(${x} ${y}) scale(1.35) translate(${-x} ${-y})` : "";
				const towardViewer = side === "left" && pose.waveReach ? ` translate(${x} ${y}) rotate(-24) scale(${1 - .31 * pose.waveReach} ${1 + .16 * pose.waveReach}) rotate(24) translate(${-x} ${-y})` : "";
				nodes[`${side}-flipper`].setAttribute("transform", `translate(0 ${pose[lift] || 0}) rotate(${pose[side]} ${x} ${y})${reach}${towardViewer}`);
			}
			for (const eye of eyes) {
				if (previous && pose.blink === previous.blink && pose.happy === previous.happy && pose.wink === previous.wink) break;
				const closure = pose.wink === void 0 ? pose.blink : eye.name === "right" ? pose.wink : 0;
				const winking = pose.wink !== void 0 && eye.name === "right";
				const eyeY = eye.cy + eye.ry * .24 * closure;
				const axis = `translate(${eye.cx} ${eyeY}) rotate(-17)`;
				const openness = Math.max(.01, 1 - closure);
				const creaseAmount = ease((closure - .54) / .43);
				const node = nodes[`${eye.name}-eye`];
				if (keeper) {
					nodes[`${eye.name}-keeper-lids`].setAttribute("d", keeperLidPath(closure, pose.happy));
					node.setAttribute("opacity", String(1 - ease((closure - .82) / .16)));
				} else {
					node.setAttribute("transform", `${axis} scale(1 ${openness}) rotate(17) translate(${-eye.cx} ${-eye.cy})`);
					node.setAttribute("opacity", String(1 - ease((closure - .72) / .26)));
				}
				const lid = nodes[`${eye.name}-lid`];
				lid.setAttribute("opacity", String(winking ? 0 : creaseAmount));
				lid.setAttribute("transform", axis);
				const bend = (22 - 57 * pose.happy) * creaseAmount;
				lid.setAttribute("d", `M-59 0 Q0 ${bend} 59 0`);
				if (eye.name === "right") {
					const crease = nodes["wink-crease"];
					crease.setAttribute("opacity", String(winking ? creaseAmount : 0));
					if (winking) {
						crease.setAttribute("stroke", lid.getAttribute("stroke"));
						crease.setAttribute("transform", `${axis} scale(${eye.rx / 30} ${eye.rx / 30 * (.35 + .65 * creaseAmount)})`);
					}
				}
			}
			if (previous && pose.sparkle === previous.sparkle && pose.sparkleLimit === previous.sparkleLimit) return;
			nodes.SparkleBurst.setAttribute("opacity", String(pose.sparkle));
			for (const [index, star] of sparkles.entries()) {
				star.setAttribute("opacity", index < (pose.sparkleLimit ?? sparkles.length) ? "1" : "0");
				const x = Number(star.dataset.x), y = Number(star.dataset.y);
				const drift = pose.sparkle * 26;
				star.setAttribute("transform", `translate(${x + Math.sign(x - 635) * drift} ${y - drift}) scale(${.7 + pose.sparkle * .4})`);
			}
		},
		setLabel(text) {
			container.querySelector("svg").setAttribute("aria-label", text);
		}
	};
}
function applyClassicCoat(svg, uid, colors, markings = "") {
	const defs = svg.querySelector("defs");
	const element = (markup) => {
		const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
		group.innerHTML = markup;
		return group;
	};
	const source = defs.querySelector(`[id="${uid}-art"]`);
	source.id = `${uid}-classic-source`;
	const plumageCoverage = "1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 .75 .25 0 0";
	defs.append(element(`<filter id="${uid}-opaque-art" color-interpolation-filters="sRGB"><feComponentTransfer><feFuncA type="linear" slope="0" intercept="1"/></feComponentTransfer></filter>
 <!-- Clean only the outer alpha fringe; colour, face and accessories stay sharp. -->
 <filter id="${uid}-coat-edge" x="-2%" y="-2%" width="104%" height="104%"><feMorphology in="SourceAlpha" operator="erode" radius="2"/><feGaussianBlur stdDeviation=".65"/></filter>
 <mask id="${uid}-coat-silhouette" maskUnits="userSpaceOnUse" x="0" y="0" width="1254" height="1254" style="mask-type:alpha"><use href="#${uid}-classic-source" filter="url(#${uid}-coat-edge)"/></mask>
 <filter id="${uid}-plumage-selection" color-interpolation-filters="sRGB"><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncR type="table" tableValues="${plumageCoverage}"/><feFuncG type="table" tableValues="${plumageCoverage}"/><feFuncB type="table" tableValues="${plumageCoverage}"/><feFuncA type="linear" slope="0" intercept="1"/></feComponentTransfer></filter>
 <mask id="${uid}-plumage-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1254" height="1254" style="mask-type:luminance"><use href="#${uid}-classic-source" filter="url(#${uid}-plumage-selection)"/>${EYES.map((e) => `<ellipse cx="${e.cx}" cy="${e.cy}" rx="${e.rx + 14}" ry="${e.ry + 14}" fill="#000"/>`).join("")}<path d="M574 661Q565 621 600 592Q661 546 739 595L737 632Q737 714 660 716Q612 710 591 665Z" fill="#000"/></mask>
 <linearGradient id="${uid}-coat-gradient" x1="0" y1="0" x2=".5" y2="1"><stop stop-color="${colors[0]}"/><stop offset="1" stop-color="${colors[1]}"/></linearGradient>
 <radialGradient id="${uid}-coat-light" gradientUnits="userSpaceOnUse" cx="510" cy="403" r="704" gradientTransform="translate(510 403) scale(.83 1) translate(-510 -403)"><stop stop-color="#ffffff" stop-opacity=".065"/><stop offset=".53" stop-color="#ffffff" stop-opacity="0"/><stop offset=".74" stop-color="#24364b" stop-opacity=".035"/><stop offset="1" stop-color="#15263a" stop-opacity=".18"/></radialGradient>
 <g id="${uid}-art" style="isolation:isolate" mask="url(#${uid}-coat-silhouette)"><use href="#${uid}-classic-source" filter="url(#${uid}-opaque-art)"/><g mask="url(#${uid}-plumage-mask)"><rect width="1254" height="1254" fill="url(#${uid}-coat-gradient)"/><g>${markings}</g><rect width="1254" height="1254" fill="url(#${uid}-coat-light)"/></g></g>`));
	for (const part of [
		"left-eye",
		"right-eye",
		"beak"
	]) svg.querySelector(`[data-part="${part}"] use`).setAttribute("href", `#${uid}-classic-source`);
}
//#endregion
//#region src/series/jade-details.js
var NS = "http://www.w3.org/2000/svg";
function jadeHorns(uid) {
	return `<defs><linearGradient id="${uid}-horn" x1="0" y1="0" x2=".7" y2="1"><stop stop-color="#f1f2cb"/><stop offset=".55" stop-color="#c6dbad"/><stop offset="1" stop-color="#74a78a"/></linearGradient></defs>
    <path d="M-24 17C-25-6-31-22-45-39C-53-49-61-60-55-67C-49-74-39-67-32-59L-22-47C-25-68-23-90-12-92C1-95 2-81 1-69C-2-41 9-27 22-8L26 17Z" fill="url(#${uid}-horn)"/>
    <path d="M-13-76Q-18-48-5-23" fill="none" stroke="#f8f8df" stroke-width="5" stroke-linecap="round" opacity=".65"/>`;
}
function applyJade(svg, uid) {
	svg.querySelector(`#${uid}-coat-gradient`).innerHTML = "<stop stop-color=\"#165c4a\"/><stop offset=\".5\" stop-color=\"#418d70\"/><stop offset=\"1\" stop-color=\"#99c4a4\"/>";
	const markings = svg.querySelector(`[id="${uid}-art"] > g`).querySelector("g");
	markings.innerHTML = `<defs>
    <radialGradient id="${uid}-cloud"><stop stop-color="#e1f2cf" stop-opacity=".57"/><stop offset="1" stop-color="#c6e6c3" stop-opacity="0"/></radialGradient>
    <filter id="${uid}-soft"><feGaussianBlur stdDeviation="13"/></filter>
  </defs>
  <ellipse cx="405" cy="354" rx="300" ry="180" fill="url(#${uid}-cloud)" transform="rotate(-24 405 354)"/>
  <ellipse cx="770" cy="994" rx="350" ry="150" fill="url(#${uid}-cloud)" transform="rotate(-22 770 994)"/>
  <g fill="none" stroke="#dcf0cd" filter="url(#${uid}-soft)" opacity=".3">
    <path d="M250 400C465 255 530 412 720 280M260 1040C470 925 681 1140 946 820" stroke-width="42"/>
  </g>
  <g fill="none" stroke="#e3f4d3" stroke-linecap="round">
    <path d="M340 399C433 318 488 355 550 358M685 1021C778 1015 864 961 900 907" stroke-width="3" opacity=".36"/>
    <path d="M350 448Q380 392 423 371" stroke-width="13" opacity=".53"/>
    <path d="M339 471l-4 10" stroke-width="8" opacity=".42"/>
    <path d="M735 985q14 19 30-3M776 964q14 19 29-4M807 940q13 17 27-5" stroke-width="4" opacity=".23"/>
  </g>`;
	const motion = svg.querySelector("[data-part=\"motion\"]");
	motion.querySelector("[data-series-accessories=\"jade\"]")?.remove();
	const horns = document.createElementNS(NS, "g");
	horns.dataset.jadeHorns = "";
	horns.innerHTML = `<g transform="translate(414 369) rotate(-27) scale(1.22)">${jadeHorns(uid + "-left")}</g>
    <g transform="translate(833 315) rotate(32) scale(1.22)">${jadeHorns(uid + "-right")}</g>`;
	const tailPath = (bend) => `M344 905
    C359 931 356 950 332 966
    C296 990 238 998 210 979
    C189 965 180 ${945 + bend} 195 ${938 + bend}
    C208 ${931 + bend} 220 ${947 + bend} 211 ${960 + bend}
    C241 ${946 + bend} 228 ${913 + bend} 202 ${913 + bend}
    C160 ${910 + bend} 139 ${946 + bend} 153 987
    C171 1043 254 1065 360 1083
    C466 1101 582 1115 688 1084
    C794 1053 897 981 938 905Z`;
	const clip = document.createElementNS(NS, "clipPath");
	clip.id = `${uid}-upper-outline`;
	clip.innerHTML = "<rect width=\"1254\" height=\"907\"/>";
	svg.querySelector("defs").append(clip);
	svg.querySelector(`[id="${uid}-coat-silhouette"] use`).setAttribute("clip-path", `url(#${clip.id})`);
	const paths = [];
	for (const suffix of [
		"coat-silhouette",
		"plumage-mask",
		"body-mask"
	]) {
		const path = document.createElementNS(NS, "path");
		path.setAttribute("fill", "white");
		path.setAttribute("d", tailPath(0));
		path.dataset.jadeTail = suffix;
		svg.querySelector(`[id="${uid}-${suffix}"]`).append(path);
		paths.push(path);
	}
	markings.insertAdjacentHTML("beforeend", `<ellipse cx="255" cy="1020" rx="150" ry="82" fill="url(#${uid}-cloud)" opacity=".45"/>
    <path d="M180 1001Q209 1031 253 1038M264 1040l13 2" fill="none" stroke="#e4efcc" stroke-width="6" stroke-linecap="round" opacity=".58"/>
    <g fill="none" stroke="#d9e8ba" stroke-width="5" stroke-linecap="round" opacity=".75"><path d="M269 996q10 13 22 2M300 1004q11 14 24 1M333 1011q11 14 24 1"/></g>`);
	motion.prepend(horns);
	return (time, active) => {
		const bend = active ? Math.sin(time / 1100) * 9 : 0;
		for (const path of paths) path.setAttribute("d", tailPath(bend));
	};
}
//#endregion
//#region \0nivo-body
var _nivo_body_default = new URL("./nivo-body.webp?v=feather-flick-20261129", "" + import.meta.url).href;
//#endregion
//#region src/series/detective-details.js
function detectiveCap(uid) {
	const crown = "M293 480C277 351 368 228 527 185C687 139 843 207 905 329Q927 377 931 440Q575 260 293 480Z";
	return `<g data-accessory="detective-cap">
  <defs>
   <linearGradient id="${uid}-tweed" x1="0" y1="0" x2=".3" y2="1"><stop stop-color="#d9b98a"/><stop offset="1" stop-color="#a57a50"/></linearGradient>
   <pattern id="${uid}-check" width="58" height="58" patternUnits="userSpaceOnUse" patternTransform="rotate(-15)">
    <path d="M0 0H58V58" fill="none" stroke="#694d38" stroke-opacity=".24" stroke-width="13"/>
    <path d="M20 0V58M0 20H58" stroke="#ffdda7" stroke-opacity=".32" stroke-width="3"/>
   </pattern>
  </defs>
  <path d="${crown}" fill="url(#${uid}-tweed)" stroke="#77553e" stroke-width="7" stroke-linejoin="round"/>
  <path d="${crown}" fill="url(#${uid}-check)"/>
  <path d="M575 183Q655 240 657 355" fill="none" stroke="#77553e" stroke-opacity=".6" stroke-width="6"/>
  <path d="M293 480Q575 260 931 440L947 460Q598 303 314 514Q278 535 248 515Q228 500 250 493Z" fill="#8a6044" stroke="#684c38" stroke-width="7" stroke-linejoin="round"/>
  <path d="M297 479Q575 267 930 443" fill="none" stroke="#e5c28b" stroke-width="8" stroke-linecap="round"/>
  <path d="M379 314Q389 234 530 205L586 214Q546 280 379 314Z" fill="#c6a075" stroke="#8b6548" stroke-width="5"/>
  <path d="M586 214Q678 168 798 239Q764 299 586 214Z" fill="#c6a075" stroke="#8b6548" stroke-width="5"/>
  <path d="M411 288Q473 266 548 226M630 216Q701 217 757 244" fill="none" stroke="#ecd1a1" stroke-opacity=".65" stroke-width="5" stroke-linecap="round"/>
  <g transform="translate(584 211) rotate(-12)" fill="#72513d" stroke="#634633" stroke-width="4" stroke-linejoin="round">
   <path d="M-5 0Q-70-51-68-9Q-71 28-5 5M5 0Q68-51 68-9Q71 28 5 5"/>
   <ellipse rx="15" ry="12" fill="#9a714d"/>
  </g>
 </g>`;
}
//#endregion
//#region src/series/porcelain-details.js
function blossom(uid, x, y, scale, angle, petalGradient) {
	const highlight = "#ffe4ef";
	return `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})">
  ${[
		0,
		72,
		144,
		216,
		288
	].map((rotation, index) => `
  <g transform="rotate(${rotation}) scale(${index % 2 ? ".96 1.03" : "1 1"})">
   <path d="M-9-10C-29-23-42-44-32-60C-25-73-9-75 0-67C12-79 31-69 33-55C37-34 20-19 9-10Z" fill="url(#${uid}-${petalGradient})"/>
   <path d="M-20-54Q-18-38-8-27" fill="none" stroke="${highlight}" stroke-opacity=".55" stroke-width="4" stroke-linecap="round"/>
  </g>`).join("")}${[
		0,
		72,
		144,
		216,
		288
	].map((rotation) => `
  <g transform="rotate(${rotation})">
   <path d="M0-5V-18" stroke="#e6f0ff" stroke-width="2.5" stroke-linecap="round"/>
   <circle cy="-20" r="3.7" fill="#e6f0ff"/>
  </g>`).join("")}<circle r="6" fill="#f1f6ff"/>
 </g>`;
}
function porcelainDetails(uid) {
	return `<g data-art="porcelain">
  <defs>
    <radialGradient id="${uid}-sheen" gradientUnits="userSpaceOnUse" cx="442" cy="443" r="455">
      <stop stop-color="#d7ebff" stop-opacity=".58"/>
      <stop offset=".53" stop-color="#b4d3f2" stop-opacity=".22"/>
      <stop offset="1" stop-color="#b4d3f2" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="${uid}-ink" gradientUnits="userSpaceOnUse" x1="585" y1="1000" x2="850" y2="812">
      <stop stop-color="#244a87"/>
      <stop offset="1" stop-color="#3d70ad"/>
    </linearGradient>
    <g id="${uid}-flower">
      ${[
		0,
		72,
		144,
		216,
		288
	].map((angle) => `
        <path transform="rotate(${angle})" fill="#2c5c9c"
          d="M0-8C-15-14-28-35-20-48C-16-56-5-56 0-50C7-58 20-54 22-44C26-31 12-14 0-8Z"/>
        <path transform="rotate(${angle})" d="M0-18Q-3-28-10-36" fill="none" stroke="#92b7dd"
          stroke-opacity=".73" stroke-width="3.6" stroke-linecap="round"/>
      `).join("")}
      <circle r="7" fill="#d9e9f5"/>
    </g>
  </defs>
  <rect width="1254" height="1254" fill="url(#${uid}-sheen)"/>
  <g fill="none" stroke="#f1f7fc" stroke-linecap="round">
    <path d="M366 437Q405 372 462 352" stroke-width="13" opacity=".66"/>
    <path d="M349 466l6-13" stroke-width="9" opacity=".52"/>
    <path d="M400 975q22 36 59 49" stroke-width="10" opacity=".65"/>
  </g>
  <g data-porcelain-branch>
    <g fill="url(#${uid}-ink)">
      <path d="M560 1009Q687 996 789 911Q829 876 850 819Q827 886 789 923Q685 1011 560 1009Z"/>
      <path d="M656 987Q623 990 611 952Q646 954 663 981Z"/>
      <path d="M755 946Q790 920 819 950Q789 964 755 946Z"/>
      <path d="M810 892Q797 874 805 847Q823 863 818 883Z"/>
      <path d="M827 869Q848 841 879 858Q858 879 827 869Z"/>
      <path d="M709 970Q710 939 695 912L700 912Q717 939 715 970Z"/>
    </g>
    <use href="#${uid}-flower" transform="translate(707 912) rotate(-11) scale(1.21)"/>
    <use href="#${uid}-flower" transform="translate(849 811) rotate(16) scale(.66)"/>
  </g> </g>`;
}
function porcelainHairpin(uid) {
	return `<g data-accessory="porcelain-hairpin" transform="translate(-245 -15)">

  <defs>
   <linearGradient id="${uid}-lotus-petal" gradientUnits="userSpaceOnUse" x1="-22" y1="-72" x2="15" y2="-8">
    <stop stop-color="#f9b6d1"/><stop offset=".5" stop-color="#e981b0"/><stop offset="1" stop-color="#c7528e"/>
   </linearGradient>
   <linearGradient id="${uid}-pendant-gem" x1="0" y1="0" x2="1" y2=".65">
    <stop stop-color="#f2fbff"/><stop offset=".48" stop-color="#d1eaff"/><stop offset="1" stop-color="#9dbbde"/>
   </linearGradient>
  </defs>
  <g transform="translate(790 315) rotate(-25)">
   <path d="M112-7C78-30 83-59 108-55Q127-51 118-37M124 12Q155 39 167 17Q175 2 162-4" fill="none" stroke="#9eb4cc" stroke-width="6" stroke-linecap="round"/>
   <path d="M112-10C86-29 89-53 108-52" fill="none" stroke="#f6fbff" stroke-width="2.5" stroke-linecap="round"/>
   ${blossom(uid, 129, 0, .62, 8, "lotus-petal")}
   <circle cx="129" r="9" fill="#fff0c6" stroke="#d7b988" stroke-width="2"/>
  </g>
  <g data-effect="hairpin-drop" data-x="930" data-y="285">
   <circle cx="930" cy="285" r="7" fill="#edf5ff" stroke="#8ba6c2" stroke-width="3"/>
   <path d="M930 292Q935 333 948 366" fill="none" stroke="#92aac5" stroke-width="4" stroke-linecap="round"/>
   <circle cx="935" cy="319" r="7" fill="#eff9ff" stroke="#a8bed4" stroke-width="2"/>
   <circle cx="943" cy="348" r="6" fill="#b8d2ec"/>
   <path d="M950 367C937 384 936 401 950 405C966 402 963 383 950 367Z" fill="url(#${uid}-pendant-gem)" stroke="#7d9fc2" stroke-width="3"/>
   <path d="M950 370 945 389 950 403 956 389Z" fill="#f4fbff" fill-opacity=".48"/>
   <g data-effect="twinkle" data-x="949" data-y="384" data-phase="1.1" data-accessory="pendant-glint">
    <path d="M949 376 951 382 957 384 951 386 949 392 947 386 941 384 947 382Z" fill="#fff"/>
   </g>
   <path d="M947 383Q943 392 947 395" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
  </g>
 </g>`;
}
function porcelainHairpinBack(uid) {
	return `<g data-accessory="porcelain-hairpin-shaft" transform="translate(-245 -15)">
  <defs>
   <linearGradient id="${uid}-pin-silver" x1="0" y1="0" x2=".2" y2="1">
    <stop stop-color="#fbffff"/><stop offset=".45" stop-color="#cfdeeb"/><stop offset="1" stop-color="#8aa4bd"/>
   </linearGradient>
  </defs>
  <g transform="translate(790 315) rotate(-25)">
   <path d="M-320 0Q-65-9 138-5Q146 0 138 5Q-65 10-320 0Z" fill="url(#${uid}-pin-silver)" stroke="#7894b2" stroke-width="3"/>
   <path d="M-280-1 106-2" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
  </g>
 </g>`;
}
//#endregion
//#region src/series/pearl-details.js
function pearlStone(uid) {
	return `<radialGradient id="${uid}-pearl-stone" cx=".32" cy=".25" r=".75">
  <stop stop-color="#fffefa"/><stop offset=".35" stop-color="#fff2e7"/>
  <stop offset=".65" stop-color="#eadceb"/><stop offset=".86" stop-color="#b9c4e4"/><stop offset="1" stop-color="#8c9bc1"/>
 </radialGradient>`;
}
function pearlSurface(uid) {
	return `<g data-art="pearl">
  <defs>
   <radialGradient id="${uid}-pearl-blush"><stop stop-color="#f6bddd" stop-opacity=".6"/><stop offset="1" stop-color="#f6bddd" stop-opacity="0"/></radialGradient>
   <radialGradient id="${uid}-pearl-blue"><stop stop-color="#b9edf1" stop-opacity=".8"/><stop offset="1" stop-color="#b9edf1" stop-opacity="0"/></radialGradient>
   <radialGradient id="${uid}-pearl-light"><stop stop-color="#fffdf4" stop-opacity=".9"/><stop offset="1" stop-color="#fffdf4" stop-opacity="0"/></radialGradient>
  </defs>
  <ellipse cx="370" cy="850" rx="360" ry="400" fill="url(#${uid}-pearl-blush)"/>
  <ellipse cx="880" cy="590" rx="310" ry="510" fill="url(#${uid}-pearl-blue)"/>
  <ellipse cx="530" cy="300" rx="330" ry="280" fill="url(#${uid}-pearl-light)"/>
  <path d="M364 444Q411 354 498 309" fill="none" stroke="#fffdf7" stroke-opacity=".85" stroke-width="15" stroke-linecap="round"/>
  <path d="M336 927C408 1066 675 1131 856 972C705 1084 442 1058 336 927Z" fill="#fff2fb" opacity=".38"/>
  <path d="M365 953Q405 1002 462 1020" fill="none" stroke="#fffaf4" stroke-width="8" stroke-linecap="round" opacity=".75"/>
 </g>`;
}
function pearlAccessories(uid) {
	return `<g data-accessory="pearl-lustre">
  <defs>${pearlStone(uid)}</defs>
  <g data-effect="twinkle" data-x="839" data-y="925" data-phase="2.4"><path d="M839 909 843 921 855 925 843 929 839 941 835 929 823 925 835 921Z" fill="#fff9f2"/></g>
 </g>`;
}
function shellDefinitions(uid) {
	return `<defs>
  <linearGradient id="${uid}-shell-lid" x1="0" y1="0" x2=".4" y2="1"><stop stop-color="#fbe1eb"/><stop offset=".55" stop-color="#f8edf0"/><stop offset="1" stop-color="#d5bfdc"/></linearGradient>
  <linearGradient id="${uid}-shell-base" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#f2d7e7"/><stop offset="1" stop-color="#bda6d0"/></linearGradient>
 </defs>`;
}
function shellArt(uid) {
	return `<path d="M-70-7C-103-30-103-59-78-65C-88-88-60-105-44-93C-47-119-17-126 0-108C17-126 47-119 44-93C60-105 88-88 78-65C103-59 103-30 70-7Q0 24-70-7Z" fill="url(#${uid}-shell-lid)" stroke="#aa8fb5" stroke-width="4" stroke-linejoin="round"/>
  <g fill="none" stroke="#fff8f4" stroke-width="5" stroke-linecap="round">
   <path d="M-73-51Q-44-25-18-9M-42-84Q-29-40-10-13M0-99V-17M42-84Q29-40 10-13M73-51Q44-25 18-9"/>
  </g>
  <path d="M-88 3Q-66 43 0 46Q66 43 88 3Z" fill="url(#${uid}-shell-base)" stroke="#aa8fb5" stroke-width="4"/>
  <ellipse cy="3" rx="88" ry="27" fill="#fff4ef" stroke="#b59bc2" stroke-width="4"/>
  <ellipse cy="5" rx="65" ry="17" fill="#e7d6e8"/>
  <ellipse cy="12" rx="31" ry="9" fill="#bda6c9" opacity=".55"/>
  <circle cy="-13" r="29" fill="url(#${uid}-pearl-stone)" stroke="#aaa2bd" stroke-width="2.5"/>
  <ellipse cx="-9" cy="-24" rx="10" ry="6" fill="#fffefa" opacity=".95"/>
  <path d="M-84 8Q0 51 84 8" fill="none" stroke="#fff3f1" stroke-width="7" stroke-linecap="round"/>
  <path d="M-44 33Q0 53 44 33" fill="none" stroke="#d1badc" stroke-width="3" stroke-linecap="round"/>`;
}
function pearlSeashell(uid) {
	return `<g data-accessory="pearl-seashell" transform="translate(1060 815) rotate(12)">
  ${shellDefinitions(uid)}${shellArt(uid)}
  <g data-effect="twinkle" data-x="-11" data-y="-27" data-phase=".7"><path d="M-11-37-8-30-1-27-8-24-11-17-14-24-21-27-14-30Z" fill="#fffef7"/></g>
 </g>`;
}
//#endregion
//#region src/series/extra-skin-details.js
var effect$1 = (kind, artwork, x, y, phase = 0) => `<g data-effect="${kind}" data-x="${x}" data-y="${y}" data-phase="${phase}">${artwork}</g>`;
var EXTRA_SIGNATURES = {
	snowy: ["Carrot nose, red scarf and coal buttons", "胡萝卜鼻子、红围巾和煤炭纽扣"],
	gold: ["Pearlescent sheen · 50-day streak", "珍珠光泽 · 连续坚持 50 天"],
	glitch: ["A pixel antenna and drifting fragments", "像素天线与漂移碎片"],
	repair: ["A larger bandage and little mending stitches", "更清晰的创可贴与小修补针脚"]
};
function extraSkinDetails(id, uid = "pearl-preview") {
	switch (id) {
		case "gold": return pearlAccessories(uid);
		case "glitch": return `<g data-accessory="pixel-antenna">
        <path d="M592 243V203H638V156" fill="none" stroke="#b6389c" stroke-width="10" stroke-linejoin="miter"/>
        <path d="M586 239V197H632V150" fill="none" stroke="#80e8ed" stroke-width="8" stroke-linejoin="miter"/>
        <rect x="621" y="127" width="30" height="30" fill="#dc58b3"/>
        <rect x="615" y="121" width="30" height="30" fill="#80e8ed"/>
        <rect x="621" y="127" width="11" height="11" fill="#d4fcff"/>
      </g><g data-accessory="digital-fragments">
        ${effect$1("digital-fragment", "<path d=\"M265 404h27v27h-27zM292 431h27v27h-27zM241 439h15v15h-15zM312 404h12v12h-12z\" fill=\"#6fe6eb\"/><path d=\"M274 413h15v15h-15zM307 446h27v13h-27z\" fill=\"#ec6cba\"/>", 285, 433)}
        ${effect$1("digital-fragment", "<path d=\"M997 691h28v28h-28zM1025 719h28v28h-28zM982 737h14v14h-14zM1066 714h12v12h-12z\" fill=\"#ec6cba\"/><path d=\"M1007 701h15v15h-15zM1039 737h26v12h-26z\" fill=\"#6fe6eb\"/>", 1032, 723, 2)}
        ${effect$1("digital-fragment", "<path d=\"M903 318h40v13h-40zM951 318h12v13h-12zM916 341h25v10h-25z\" fill=\"#6fe6eb\"/>", 935, 331, 4)}
      </g>`;
		case "repair": return `<g fill="#f2a6b2"><ellipse cx="410" cy="715" rx="29" ry="12" transform="rotate(-17 410 715)"/><ellipse cx="880" cy="624" rx="28" ry="12" transform="rotate(-17 880 624)"/></g><g data-accessory="bandage" transform="translate(760 355) rotate(-12)">
        <rect x="-68" y="-27" width="136" height="54" rx="22" fill="#d7a680" stroke="#b28565" stroke-width="4"/>
        <rect x="-22" y="-24" width="44" height="48" rx="8" fill="#f3cfae"/>
        <path d="M-48-8v16M48-8v16M-7-12v24M7-12v24" stroke="#b88c6c" stroke-width="4"/>
      </g>
      <g data-accessory="mending-stitches" fill="none" stroke-linecap="round">
        <path d="M758 846Q808 897 790 965" stroke="#5b94a8" stroke-width="6"/>
        <path d="M749 866l30-17M766 895l33-10M774 927l34-1M772 957l32 8" stroke="#f3d6b4" stroke-width="10"/>
        <path d="M749 866l30-17M766 895l33-10M774 927l34-1M772 957l32 8" stroke="#fff1d9" stroke-width="3"/>
      </g>`;
		default: return null;
	}
}
//#endregion
//#region src/series/focused-details.js
var notebook = `<g data-accessory="focus-notebook"><g><g data-back-cover>
 <rect x="-120" y="-132" width="246" height="276" rx="22" fill="#5489b4"/>
 <rect x="-123" y="-137" width="240" height="272" rx="21" fill="#97c6e4"/>
 <path d="M-108-114V109Q-108 119-98 119H93" fill="none" stroke="#b7dbef" stroke-width="4" stroke-linecap="round"/>
 <path d="M-102-136V132" stroke="#80b3d5" stroke-width="5"/>
 <path d="M-74-145V-124M-29-145V-124M16-145V-124M61-145V-124" fill="none" stroke="#d2e3ee" stroke-width="7" stroke-linecap="round"/>
 </g></g></g>`;
var pencil = `<g data-accessory="focus-pencil"><g transform="translate(268 789) rotate(-23)">
 <path d="M-18 61V-104L0-157 18-104V61Z" fill="#f8c65e"/>
 <path d="M0-104H18V61H0Z" fill="#dc9c3c"/>
 <path d="M-18-104 0-157 18-104Z" fill="#f4dfb2"/>
 <path d="M-6-139 0-157 6-139Z" fill="#34435b"/>
 <path d="M-10-96V40" stroke="#ffe39a" stroke-width="5" stroke-linecap="round"/>
 <rect x="-18" y="51" width="36" height="15" rx="3" fill="#c4d7df"/>
 <path d="M-18 66H18V84Q18 94 8 94H-8Q-18 94-18 84Z" fill="#edb0a3"/>
 </g></g>`;
var glasses = `<g data-accessory="focus-glasses" fill="none" stroke-linecap="round" stroke-linejoin="round">

 <g transform="translate(644 557) rotate(-17)">
  <path d="M-290-45Q-330-54-360-85M290-45Q307-37 314-22" stroke="#91b8db" stroke-width="17"/>
  <path d="M-36-12Q0-38 36-12" stroke="#99bad5" stroke-width="20"/>
  <rect x="-290" y="-124" width="254" height="246" rx="67" stroke="#8caed0" stroke-width="23"/>
  <rect x="36" y="-124" width="254" height="246" rx="67" stroke="#8caed0" stroke-width="23"/>
  <path d="M-36-15Q0-41 36-15" stroke="#eef5fc" stroke-width="12"/>
  <rect x="-290" y="-127" width="254" height="246" rx="67" stroke="#eef5fc" stroke-width="14"/>
  <rect x="36" y="-127" width="254" height="246" rx="67" stroke="#eef5fc" stroke-width="14"/>
  <path d="M-267-69Q-267-102-235-102M59-69Q59-102 91-102" stroke="white" stroke-width="6"/>
 </g></g>`;
var focusedAccessories = () => notebook + pencil + glasses;
function mountFocusedWriting(svg, uid) {
	const revised = svg;
	const book = revised.querySelector("[data-accessory=\"focus-notebook\"]");
	const bookArt = book.firstElementChild;
	const pen = revised.querySelector("[data-accessory=\"focus-pencil\"]");
	const penArt = pen.firstElementChild;
	bookArt.insertAdjacentHTML("beforeend", ["M-16 11q5-12 10 0t10 0q5-11 9-2l6 2q5-9 9-2l8 1q5-10 10 0", "M-16 67q5-13 10 0t10 0l6-3q5-10 9 0t9 0l10-2"].map((d) => `<path data-writing opacity="0" d="${d}" fill="none" stroke="#567087" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>`).join(""));
	const ink = [...bookArt.querySelectorAll("[data-writing]")];
	const lengths = ink.map((p) => p.getTotalLength());
	const handLayers = {};
	for (const part of ["left-flipper", "right-flipper"]) {
		const flipper = revised.querySelector(`[data-part="${part}"]`);
		const layer = document.createElementNS("http://www.w3.org/2000/svg", "g");
		layer.dataset.handLayer = part;
		layer.setAttribute("mask", `url(#${uid}-plumage-mask)`);
		handLayers[part] = layer;
		book.before(layer);
		layer.append(flipper);
	}
	book.before(handLayers["right-flipper"], handLayers["left-flipper"], pen);
	const gazeEyes = ["left", "right"].map((side) => {
		const eye = revised.querySelector(`[data-part="${side}-eye"]`), art = eye.querySelector("use");
		const window = document.createElementNS("http://www.w3.org/2000/svg", "g");
		window.dataset.gazeWindow = side;
		window.setAttribute("clip-path", art.getAttribute("clip-path"));
		eye.append(window);
		window.append(art);
		art.dataset.gazeArt = side;
		return {
			art,
			dx: side === "left" ? 13 : -9
		};
	});
	const clamp = (v) => Math.max(0, Math.min(1, v));
	const ease = (v) => {
		const x = clamp(v);
		return x * x * (3 - 2 * x);
	};
	const mix = (a, b, p) => a + (b - a) * p;
	function reachFromShoulder(node, root, restGrip, grip) {
		const ux = restGrip[0] - root[0], uy = restGrip[1] - root[1], length = Math.hypot(ux, uy);
		const vx = grip[0] - root[0], vy = grip[1] - root[1], reach = Math.hypot(vx, vy);
		const u = [ux / length, uy / length], v = [vx / reach, vy / reach], scale = reach / length;
		const a = scale * v[0] * u[0] + v[1] * u[1], c = scale * v[0] * u[1] - v[1] * u[0];
		const b = scale * v[1] * u[0] - v[0] * u[1], d = scale * v[1] * u[1] + v[0] * u[0];
		node.setAttribute("transform", `matrix(${a} ${b} ${c} ${d} ${root[0] - a * root[0] - c * root[1]} ${root[1] - b * root[0] - d * root[1]})`);
	}
	const left = revised.querySelector("[data-part=\"left-flipper\"]");
	const right = revised.querySelector("[data-part=\"right-flipper\"]");
	return {
		pose(pose, time = 0, active = false) {
			const special = !!(pose.peek || pose.reacting || pose.happy || pose.sparkle);
			const phase = active && !special ? time % 8e3 : 0;
			const lift = ease(phase / 1e3) * (1 - ease((phase - 4600) / 1e3));
			return {
				...pose,
				rotate: pose.rotate + 3 * lift,
				y: pose.y + 9 * lift
			};
		},
		render(pose, time = 0, active = false) {
			const special = !!(pose.peek || pose.reacting || pose.happy || pose.sparkle);
			const phase = active && !special ? time % 8e3 : 0;
			const lift = ease(phase / 1e3) * (1 - ease((phase - 4600) / 1e3));
			const gaze = ease((phase - 400) / 700) * (1 - ease((phase - 4200) / 850));
			for (const { art, dx } of gazeEyes) art.setAttribute("transform", `translate(${dx * gaze} ${32 * gaze})`);
			book.setAttribute("opacity", pose.peek ? "0" : "1");
			pen.setAttribute("opacity", pose.peek ? "0" : "1");
			if (special) {
				bookArt.setAttribute("transform", "translate(829 882) rotate(9) scale(.98 .92)");
				penArt.setAttribute("transform", "translate(268 789) rotate(-23)");
				book.setAttribute("transform", right.getAttribute("transform") || "");
				pen.setAttribute("transform", left.getAttribute("transform") || "");
				for (const path of ink) path.setAttribute("stroke-dashoffset", "1");
				return;
			}
			const bx = mix(829, 710, lift), by = mix(882, 885, lift), br = mix(9, -9, lift), rad = br * Math.PI / 180;
			const pageX = .98, pageY = .92;
			const onPage = (x, y) => ({
				x: bx + x * pageX * Math.cos(rad) - y * pageY * Math.sin(rad),
				y: by + x * pageX * Math.sin(rad) + y * pageY * Math.cos(rad)
			});
			book.setAttribute("transform", "");
			bookArt.setAttribute("transform", `translate(${bx} ${by}) rotate(${br}) scale(${pageX} ${pageY})`);
			const hold = onPage(112, -18), holdX = hold.x, holdY = hold.y;
			reachFromShoulder(right, [969, 716], [1035, 850], [mix(1035, holdX, lift), mix(850, holdY, lift)]);
			const a = clamp((phase - 1200) / 1200), b = clamp((phase - 2800) / 1200);
			ink[0].setAttribute("stroke-dashoffset", String(1 - a));
			ink[1].setAttribute("stroke-dashoffset", String(1 - b));
			const row = phase < 2600 ? 0 : 1, progress = row === 0 ? a : b;
			const point = ink[row].getPointAtLength(lengths[row] * progress);
			let py = point.y;
			if (phase >= 2400 && phase < 2800) {
				const k = ease((phase - 2400) / 400);
				const end = ink[0].getPointAtLength(lengths[0]);
				const start = ink[1].getPointAtLength(0);
				point.x = mix(end.x, start.x, k);
				py = mix(end.y, start.y, k) - 24 * Math.sin(k * Math.PI);
			}
			const tip = onPage(point.x, py), tipX = tip.x, tipY = tip.y;
			const angle = mix(-23, 125, lift), pr = angle * Math.PI / 180, penScale = 1;
			const px = mix(268, tipX - 157 * penScale * Math.sin(pr), lift), penY = mix(789, tipY + 157 * penScale * Math.cos(pr), lift);
			pen.setAttribute("transform", "");
			penArt.setAttribute("transform", `translate(${px} ${penY}) rotate(${angle}) scale(${penScale})`);
			const gripX = px - 40 * penScale * Math.sin(pr), gripY = penY + 40 * penScale * Math.cos(pr);
			reachFromShoulder(left, [310, 755], [268, 850], [gripX - 15.63 * (1 - lift), gripY + 24.18 * (1 - lift)]);
		}
	};
}
//#endregion
//#region src/series/turbo-details.js
var fx$3 = (kind, art, x, y) => `<g data-effect="${kind}" data-x="${x}" data-y="${y}">${art}</g>`;
function turboFlash(uid, icon = false) {
	const glow = `${uid}-turbo-glow`, bolt = `${uid}-turbo-bolt`;
	const halo = `<ellipse rx="48" ry="43" fill="url(#${glow})"/>`;
	return `<g data-accessory="turbo-flash" transform="${icon ? "translate(50 86) scale(.33)" : "translate(624 945) scale(2.2)"}">
  <defs>
   <radialGradient id="${glow}">
    <stop stop-color="#fff4ad" stop-opacity=".92"/>
    <stop offset=".42" stop-color="#ffc15c" stop-opacity=".57"/>
    <stop offset=".74" stop-color="#ff7599" stop-opacity=".28"/>
    <stop offset="1" stop-color="#ff7599" stop-opacity="0"/>
   </radialGradient>
   <linearGradient id="${bolt}" x1="0" y1="0" x2="0" y2="1">
    <stop stop-color="#fffdf1"/><stop offset=".58" stop-color="#fff3a5"/><stop offset="1" stop-color="#ffc454"/>
   </linearGradient>
  </defs>
  ${icon ? halo : fx$3("turbo-breath", halo, 0, 0)}
  <g ${icon ? "" : "data-effect=\"turbo-core\""}>
  <path d="M15-33-22 5-3 3-14 34 25-10 5-7Z" fill="url(#${bolt})" stroke="#fff4b8" stroke-width="1.5" stroke-linejoin="round"/>
  </g>
 </g>`;
}
function electricArc(uid, path, transform) {
	return `<g data-accessory="electric-arc" transform="${transform}" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="${path}" stroke="#ffc64c" stroke-width="17" opacity=".55" filter="url(#${uid}-electric-glow)"/>
  <path d="${path}" stroke="#ffd56a" stroke-width="6.5"/>
  <path d="${path}" stroke="#fff9d5" stroke-width="2.3"/>
 </g>`;
}
function arcGlow(uid) {
	return `<defs><filter id="${uid}-electric-glow" x="-100%" y="-50%" width="300%" height="200%"><feGaussianBlur stdDeviation="5"/></filter></defs>`;
}
var leftArc = "M235 495 209 551 246 542 229 589 263 576 249 626";
var rightArc = "M1015 337 993 385 1023 379 1008 426 1040 410 1024 464";
function turboDetails(uid) {
	return `${arcGlow(uid)}
  <g data-effect="turbo-discharge" data-x="235" data-y="560" data-phase="0">${electricArc(uid, leftArc, "translate(-22 0)")}</g>
  <g data-effect="turbo-discharge" data-x="1015" data-y="400" data-phase=".9">${electricArc(uid, rightArc, "translate(0 0)")}</g>
  ${turboFlash(uid)}`;
}
//#endregion
//#region src/series/ghost-veil.js
function ghostVeilPath(ripple = 0) {
	return `M285 805C225 664 256 469 407 304C477 225 552 182 615 199Q643 206 618 244C803 205 963 327 992 536Q1015 705 1030 863L1050 1025
    Q1005 ${995 + ripple} 955 1050Q909 ${1110 - ripple} 853 1060
    Q803 ${1023 + ripple} 752 1080Q701 ${1134 - ripple} 650 1084
    Q601 ${1041 + ripple} 551 1092Q503 ${1144 - ripple} 452 1088
    Q404 ${1049 + ripple} 367 1094Q322 1124 298 1036Q285 1005 310 954Z`;
}
function ghostVeil(uid) {
	return `<g data-accessory="ghost-veil">
    <defs>
      <linearGradient id="${uid}-veil-light" x2=".3" y2="1">
        <stop stop-color="#edf7fc" stop-opacity=".88"/>
        <stop offset=".55" stop-color="#dceef7" stop-opacity=".7"/>
        <stop offset="1" stop-color="#d5eafa" stop-opacity=".28"/>
      </linearGradient>
      <mask id="${uid}-veil-opening" maskUnits="userSpaceOnUse" x="0" y="0" width="1254" height="1254" style="mask-type:luminance">
        <rect width="1254" height="1254" fill="white"/>
        <ellipse cx="644" cy="580" rx="345" ry="238" transform="rotate(-17 644 580)" fill="black"/>
      </mask>
    </defs>
    <g mask="url(#${uid}-veil-opening)">
      <path data-effect="ghost-veil" d="${ghostVeilPath()}" fill="url(#${uid}-veil-light)" stroke="#d8edf8" stroke-width="5" stroke-opacity=".65" stroke-linejoin="round"/>
      <path d="M336 485Q398 310 552 247M888 397Q949 463 961 566" fill="none" stroke="#f4fbff" stroke-width="10" stroke-linecap="round" opacity=".58"/>
      <path d="M371 825Q334 933 367 1016M477 874Q442 981 461 1046M826 840Q861 929 852 1005M932 780Q975 872 964 966" fill="none" stroke="#f0f9ff" stroke-width="7" stroke-linecap="round" opacity=".27"/>
    </g>
    <g data-effect="ghost-mote" data-x="211" data-y="586" data-phase="0">
      <path d="M210 630C158 615 171 570 222 545Q203 570 225 585Q250 610 210 630Z" fill="#c9e8ff" opacity=".65"/>
      <path d="M203 607Q185 593 209 573" fill="none" stroke="#effaff" stroke-width="5" stroke-linecap="round"/>
    </g>
    <g data-effect="ghost-mote" data-x="1082" data-y="429" data-phase="2">
      <path d="M1083 463C1040 449 1055 414 1095 394Q1080 417 1097 428Q1114 450 1083 463Z" fill="#d4edff" opacity=".6"/>
    </g>
  </g>`;
}
//#endregion
//#region src/series/peek-accessory-options.js
function peekAccessoryOption(option, uid) {
	switch (option) {
		case "cap": return `<g data-accessory="sideways-cap">
  <defs><linearGradient id="${uid}-cap" x2=".7" y2="1"><stop stop-color="#b1d4bc"/><stop offset="1" stop-color="#79a68c"/></linearGradient></defs>
  <path d="M293 480C297 340 409 220 568 203C748 166 895 274 931 440Q575 260 293 480Z" fill="url(#${uid}-cap)" stroke="#628b73" stroke-width="6"/>
  <path d="M293 448Q229 438 181 482Q236 533 377 476Z" fill="#8ab197" stroke="#628b73" stroke-width="6" stroke-linejoin="round"/>
  <path d="M293 480Q575 260 931 440L934 461Q575 286 296 501Z" fill="#628b73"/>
  <path d="M573 209Q498 265 497 368" fill="none" stroke="#d0e3cb" stroke-width="7" opacity=".65"/>
  <ellipse cx="576" cy="205" rx="24" ry="13" fill="#5d896e"/>
  <path d="M339 402l34-25M846 353l26 20" stroke="#d0e3cb" stroke-width="7" stroke-linecap="round"/>
 </g>`;
		case "goggles": return `<g data-accessory="peek-goggles">
  <defs><linearGradient id="${uid}-goggle-lens" x1="0" y1="0" x2=".7" y2="1"><stop stop-color="#e6f6e8"/><stop offset=".5" stop-color="#b4d8c5"/><stop offset="1" stop-color="#8ab9a6"/></linearGradient><linearGradient id="${uid}-goggle-rim" x2="0" y2="1"><stop stop-color="#f0d79d"/><stop offset="1" stop-color="#c2a269"/></linearGradient></defs>
  <defs><mask id="${uid}-goggle-band-mask" x="0" y="0" width="1254" height="1254" maskUnits="userSpaceOnUse" style="mask-type:alpha"><use href="#${uid}-classic-source"/></mask></defs>
  <g mask="url(#${uid}-goggle-band-mask)"><g transform="translate(625 402) rotate(-17)" data-accessory="woven-goggle-band">
   <path d="M-341-49C-279-67-234-38-166-23L-166 23C-234 7-282-17-338 1ZM166-23C228-25 271 38 300 105L264 128C239 63 206 24 166 23Z" fill="#94aa77"/>
   <path d="M-338-5C-282-23-234 1-166 17V23C-234 7-282-17-338 1ZM166 17C210 18 244 60 270 124L264 128C239 63 206 24 166 23Z" fill="#6e8657"/>
   <path d="M-333-39C-277-54-231-29-177-17M179-13C227-10 261 46 287 107" fill="none" stroke="#cad6b0" stroke-width="3" stroke-dasharray="7 10" stroke-linecap="round" opacity=".6"/>
  </g></g>
  <g transform="translate(625 402) rotate(-17)">
   <rect x="-201" y="-24" width="29" height="48" rx="7" fill="url(#${uid}-goggle-rim)" stroke="#9a8154" stroke-width="4"/>
   <rect x="172" y="-24" width="29" height="48" rx="7" fill="url(#${uid}-goggle-rim)" stroke="#9a8154" stroke-width="4"/>
   <path d="M-31 6Q0-9 31 6" fill="none" stroke="#7c704d" stroke-width="19" stroke-linecap="round"/>
   <path d="M-31 1Q0-13 31 1" fill="none" stroke="#dec38a" stroke-width="12" stroke-linecap="round"/>
   <rect x="-189" y="-37" width="160" height="99" rx="41" fill="#5e6945"/>
   <rect x="29" y="-37" width="160" height="99" rx="41" fill="#5e6945"/>
   <rect x="-186" y="-48" width="157" height="99" rx="39" fill="url(#${uid}-goggle-rim)" stroke="#9a8154" stroke-width="5"/>
   <rect x="29" y="-48" width="157" height="99" rx="39" fill="url(#${uid}-goggle-rim)" stroke="#9a8154" stroke-width="5"/>
   <rect x="-173" y="-35" width="131" height="73" rx="29" fill="url(#${uid}-goggle-lens)" stroke="#829b7c" stroke-width="4"/>
   <rect x="42" y="-35" width="131" height="73" rx="29" fill="url(#${uid}-goggle-lens)" stroke="#829b7c" stroke-width="4"/>
   <path d="M-156 10Q-159-20-132-20H-109M59 10Q56-20 83-20H106" fill="none" stroke="#f8fff3" stroke-width="8" stroke-linecap="round" opacity=".9"/>
   <path d="M-78-20-96 21M137-20 119 21" stroke="#e6f5df" stroke-width="6" stroke-linecap="round" opacity=".55"/>
  </g>
 </g>`;
		case "bow": return `<g data-accessory="little-bow">
  <path d="M421 799Q623 862 865 749" fill="none" stroke="#9d8953" stroke-width="16"/>
  <g transform="translate(637 814) rotate(-15)">
   <path d="M-13 0C-50-39-96-63-109-40Q-125-5-106 42C-92 63-48 37-13 12Z" fill="#e8ca80" stroke="#b49656" stroke-width="5"/>
   <path d="M13 0C50-39 96-63 109-40Q125-5 106 42C92 63 48 37 13 12Z" fill="#f0d79c" stroke="#b49656" stroke-width="5"/>
   <path d="M-84-27Q-44-10-20 4M83 28Q44 16 20 5" fill="none" stroke="#fff0bd" stroke-width="7" stroke-linecap="round"/>
   <rect x="-22" y="-29" width="44" height="66" rx="15" fill="#c9a965"/>
   <path d="M-8-19V24" stroke="#f2d99b" stroke-width="6" stroke-linecap="round"/>
  </g>
 </g>`;
		default: return "";
	}
}
//#endregion
//#region src/series/party-details.js
var frameArt = `<path d="M-119-60Q-120-83-93-86H91Q119-83 119-61L108 26Q103 81 58 86H-52Q-103 84-110 34Z" fill="#251b3f"/>
  <path d="M-99-59Q-99-67-87-67H85Q99-66 98-55L88 25Q83 65 53 67H-48Q-83 66-90 28Z" fill="#493566" fill-opacity=".83"/>
  <path d="M-92-56H-21L-75 12-86 8Z" fill="#b2b3ee" fill-opacity=".26"/>
  <path d="M-69 53Q-52 59-32 58H45" fill="none" stroke="#8878ae" stroke-opacity=".45" stroke-width="5" stroke-linecap="round"/>
  <path d="M-106-63h9M97-63h9" stroke="#f4d58f" stroke-width="5" stroke-linecap="round"/>`;
var partySunglasses = `<g data-accessory="party-sunglasses" transform="translate(644 558) rotate(-16.7)">
  <path d="M-277-48l-42-13M277-48l28-6M-51-35Q0-58 51-35" fill="none" stroke="#251b3f" stroke-width="18" stroke-linecap="round"/>
  ${[-162, 162].map((x) => `<g transform="translate(${x} 0)">${frameArt}</g>`).join("")}
</g>`;
var partyWineGlass = `<g data-accessory="party-wine-glass" transform="translate(1012 806) rotate(21)">
  <path d="M-46-187C-55-159-65-125-54-96C-45-70-24-57 0-57S45-70 54-96C65-125 55-159 46-187Z" fill="#efe8ff" fill-opacity=".82" stroke="#71558d" stroke-width="5" stroke-linejoin="round"/>
  <path d="M-52-121C-55-91-32-64 0-64S55-91 52-121Z" fill="#a92d62"/>
  <path d="M-45-104Q-35-72-4-71" fill="none" stroke="#e96991" stroke-width="6" stroke-linecap="round"/>
  <ellipse cy="-121" rx="52" ry="9" fill="#d64a7f"/>
  <ellipse cy="-187" rx="46" ry="8" fill="#f7f0ff" fill-opacity=".65" stroke="#71558d" stroke-width="5"/>
  <path d="M-34-171Q-44-148-43-132" fill="none" stroke="#fff" stroke-opacity=".95" stroke-width="8" stroke-linecap="round"/>
  <path d="M40-157Q48-134 43-116" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="4" stroke-linecap="round"/>
  <ellipse cy="42" rx="37" ry="9" fill="#ddd0ed" stroke="#71558d" stroke-width="5"/>
  <path d="M0-55V-11m0 21v30" fill="none" stroke="#71558d" stroke-width="11" stroke-linecap="round"/>
  <path d="M-1-55V-11m0 21v29" fill="none" stroke="#fcf5ff" stroke-width="5" stroke-linecap="round"/>
  <path d="M-25 41Q-10 45 9 44" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
</g>`;
`${[26.5, 73.5].map((x) => `<g transform="translate(${x} 49) scale(.16)">${frameArt}</g>`).join("")}`;
//#endregion
//#region src/series/signature-details.js
var fx$2 = (kind, art, x, y, phase = 0) => `<g data-effect="${kind}" data-x="${x}" data-y="${y}" data-phase="${phase}">${art}</g>`;
({ ...EXTRA_SIGNATURES });
function signatureDetails(id, uid) {
	switch (id) {
		case "peekaboo": return peekAccessoryOption("goggles", uid);
		case "waiting": return `<path d="M924 730Q883 714 847 738" fill="none" stroke="#e4c06e" stroke-width="8" stroke-linecap="round"/><g data-accessory="hourglass" transform="translate(847 816) rotate(-9)">
  <path d="M-55-75H55Q58-24 20 0Q58 25 55 78H-55Q-58 25-20 0Q-58-24-55-75Z" fill="#bff3ee" stroke="#327e80" stroke-width="8"/>
  <path d="M-41-59H41Q38-32 0-13Q-38-32-41-59M-42 65Q-25 31 0 20Q25 31 42 65Z" fill="#edc875"/>
  <path d="M0-11V22" stroke="#edc875" stroke-width="5" stroke-linecap="round"/>
  <path d="M-66-80H66M-66 84H66" stroke="#235f67" stroke-width="15" stroke-linecap="round"/>
  <path d="M-42-66Q-47-38-25-21" stroke="#efffff" stroke-width="6" fill="none" stroke-linecap="round"/>
 </g>`;
		case "relieved": return `<g data-accessory="warm-mug" transform="translate(621 881) rotate(-8)">
  <path d="M69-35Q133-48 130-2Q127 45 74 34" fill="none" stroke="#d9ece4" stroke-width="22"/>
  <path d="M-86-54H84L74 44Q69 75 0 78Q-69 75-75 44Z" fill="#e2f0df"/>
  <ellipse cy="-52" rx="85" ry="22" fill="#bdd6c8"/><ellipse cy="-51" rx="69" ry="13" fill="#a57b4a"/>
  <path d="M-61-21L-54 32Q-51 48-33 52" fill="none" stroke="#f7fff1" stroke-width="9" stroke-linecap="round"/>
 </g>${fx$2("steam", "<path d=\"M574 785Q551 762 573 745M632 776Q611 750 634 726\" fill=\"none\" stroke=\"#d2eee0\" stroke-width=\"9\" stroke-linecap=\"round\"/>", 605, 780)}`;
		case "focused": return focusedAccessories();
		case "turbo": return turboDetails(uid);
		case "starstruck": return `<g data-accessory="star-orbit">
  <ellipse cx="640" cy="239" rx="241" ry="63" transform="rotate(-13 640 239)" fill="none" stroke="#ddb4dd" stroke-width="7" opacity=".8"/>
  ${[
			[
				414,
				285,
				1
			],
			[
				797,
				171,
				.8
			],
			[
				857,
				250,
				.55
			]
		].map(([x, y, s], i) => fx$2("orbit-star", `<path transform="translate(${x} ${y}) scale(${s})" d="M0-49 15-16 51-12 25 13 30 49 0 32-30 49-25 13-51-12-15-16Z" fill="#ffe295" stroke="#d9a65b" stroke-width="3"/>`, x, y, i / 3)).join("")}
 </g>`;
		case "squished": return `<g data-accessory="soft-cushion">
  <path d="M365 947Q625 1009 874 920L891 958 856 985 891 1021Q634 1153 345 1043L374 1009 341 978Z" fill="#dec9e8" stroke="#b595c4" stroke-width="7" stroke-linejoin="round"/>
  <path d="M389 990Q621 1066 845 966" fill="none" stroke="#f0e2f5" stroke-width="9" stroke-linecap="round"/>
  <path d="M371 979 401 997M361 1030 398 1016M870 958 842 982M874 1016 842 1003" stroke="#b595c4" stroke-width="6" stroke-linecap="round"/>
 </g>`;
		case "bored": return `<g data-accessory="ellipsis" data-effect="thought" data-x="933" data-y="276">
  <path d="M838 239Q838 212 866 210H1030Q1060 210 1060 239V292Q1060 319 1030 319H911L875 345 878 319H866Q838 319 838 292Z" fill="#e1d6c8" stroke="#a8947d" stroke-width="5"/>
  <g fill="#8e7c68"><circle cx="890" cy="265" r="10"/><circle cx="949" cy="265" r="10"/><circle cx="1008" cy="265" r="10"/></g>
 </g>`;
		case "revived": return `<g data-accessory="fresh-sprout" data-effect="sprout" data-x="599" data-y="292">
  <path d="M598 301Q606 228 616 181" fill="none" stroke="#a0d879" stroke-width="15" stroke-linecap="round"/>
  <path d="M609 244C528 253 480 195 488 150C569 144 610 183 609 244Z" fill="#a3dc7d"/>
  <path d="M611 216C624 136 682 116 739 131C729 200 674 227 611 216Z" fill="#c3ed98"/>
  <path d="M601 232 512 173M623 205 713 148" fill="none" stroke="#e4f9bd" stroke-width="6" stroke-linecap="round"/>
 </g>`;
		case "ghost": return ghostVeil(uid);
		default: return null;
	}
}
//#endregion
//#region src/series/classic-accessories.js
var fx$1 = (kind, art, x = 0, y = 0, phase = 0) => `<g data-effect="${kind}" data-x="${x}" data-y="${y}" data-phase="${phase}">${art}</g>`;
var star = (x, y, s = 1, color = "#ffdc83") => fx$1("twinkle", `<path transform="translate(${x} ${y}) scale(${s})" d="M0-22 7-7 22 0 7 7 0 22-7 7-22 0-7-7Z" fill="${color}"/>`, x, y, (x + y) % 7 / 7);
var heart = (x, y, s = 1) => fx$1("heart", `<path transform="translate(${x} ${y}) scale(${s})" d="M0 24C-48-6-35-38-13-30Q0-27 0-15Q0-27 13-30C35-38 48-6 0 24Z" fill="#ec85bb"/>`, x, y, x % 11 / 11);
var cheeks = (color = "#f2a6b2") => `<g fill="${color}" data-accessory="cheeks"><ellipse cx="410" cy="715" rx="29" ry="12" transform="rotate(-17 410 715)"/><ellipse cx="880" cy="624" rx="28" ry="12" transform="rotate(-17 880 624)"/></g>`;
function classicAccessories(id, uid) {
	const extra = extraSkinDetails(id, uid);
	if (extra !== null) return extra;
	const signature = signatureDetails(id, uid);
	if (signature !== null) return signature;
	switch (id) {
		case "sleepy": return `<g data-accessory="sleeping-cap">
  <path d="M293 480C275 346 373 209 531 166C700 111 843 168 889 286Q912 343 961 378Q994 393 1012 421Q960 452 931 440Q575 260 293 480Z" fill="#a4aae7" stroke="#737dbb" stroke-width="7" stroke-linejoin="round"/>
  <path d="M351 355Q403 248 535 208Q683 163 786 221" fill="none" stroke="#bec4f4" stroke-width="12" stroke-linecap="round"/>
  <path d="M293 480Q575 260 931 440L934 467Q577 289 296 508Z" fill="#e1e7ff" stroke="#b9c3eb" stroke-width="4" stroke-linejoin="round"/>
  ${fx$1("pom", "<circle cx=\"1008\" cy=\"423\" r=\"32\" fill=\"#edf1ff\"/><circle cx=\"997\" cy=\"410\" r=\"10\" fill=\"#fff\" opacity=\".6\"/>", 1008, 423)}
 </g>${fx$1("sleep", "<path d=\"M1016 353h32l-32 32h32\" fill=\"none\" stroke=\"#a5afe8\" stroke-width=\"8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>", 1032, 369, .2)}${fx$1("sleep", "<path d=\"M1071 287h24l-24 24h24\" fill=\"none\" stroke=\"#b4b9ee\" stroke-width=\"7\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>", 1083, 299, .68)}`;
		case "party": return `<g data-accessory="party-hat" transform="translate(352 330) rotate(-38) scale(.68)">
  <defs>
   <path id="${uid}-party-shape" d="M-132 30L-12-171Q0-188 12-171L132 30Q0 69-132 30Z"/>
   <clipPath id="${uid}-party-cone"><use href="#${uid}-party-shape"/></clipPath>
   <linearGradient id="${uid}-party-fabric"><stop stop-color="#87e9df"/><stop offset=".45" stop-color="#44cfc9"/><stop offset="1" stop-color="#1699a9"/></linearGradient>
   <linearGradient id="${uid}-party-ribbon"><stop stop-color="#fff0b5"/><stop offset=".5" stop-color="#ffe19a"/><stop offset="1" stop-color="#e9b94e"/></linearGradient>
  </defs>
  <use href="#${uid}-party-shape" fill="url(#${uid}-party-fabric)"/>
  <g clip-path="url(#${uid}-party-cone)">
   <path d="M0-180Q25-60 132 30L163 60V-190Z" fill="#087f96" opacity=".16"/>
   <path d="M-65-105Q0-80 65-105L81-78Q0-45-81-78Z" fill="url(#${uid}-party-ribbon)"/>
   <path d="M-105-37Q0 2 105-37L123-8Q0 36-123-8Z" fill="url(#${uid}-party-ribbon)"/>
   <path d="M-65-104Q0-79 65-104M-105-36Q0 3 105-36" fill="none" stroke="#fff7d5" stroke-width="3" opacity=".8"/>
  </g>
  <path d="M-132 30Q0 69 132 30L136 49Q0 91-136 49Z" fill="url(#${uid}-party-ribbon)"/>
  <path d="M-131 31Q0 70 131 31" fill="none" stroke="#fff5cb" stroke-width="4" stroke-linecap="round"/>
  ${fx$1("pom", "<circle cy=\"-177\" r=\"15\" fill=\"#edbd53\"/><circle cx=\"-3\" cy=\"-180\" r=\"12\" fill=\"#ffe393\"/><ellipse cx=\"-7\" cy=\"-185\" rx=\"4\" ry=\"3\" fill=\"#fff4c7\"/>", 0, -177)}
 </g>${star(1030, 513, .75, "#dda3f2")}${star(238, 596, .65, "#70dce5")}${fx$1("confetti", "<path d=\"m1027 354 17-14\" stroke=\"#ffd86b\" stroke-width=\"12\" stroke-linecap=\"round\"/>", 1035, 347, .2)}${fx$1("confetti", "<path d=\"m249 459-11-20\" stroke=\"#ffd86b\" stroke-width=\"12\" stroke-linecap=\"round\"/>", 243, 449, .65)}`;
		case "champion": return `<g data-accessory="crown">
  <defs>
   <linearGradient id="${uid}-crown-ice" x2="0" y2="1"><stop stop-color="#f0fcff"/><stop offset=".55" stop-color="#cef1fb"/><stop offset="1" stop-color="#a0dce9"/></linearGradient>
   <linearGradient id="${uid}-crown-band" x2="0" y2="1"><stop stop-color="#b4e5f2"/><stop offset="1" stop-color="#81c4da"/></linearGradient>
  </defs>
  <path d="M297 428Q345 213 598 223Q830 212 927 398L931 440Q575 260 293 480Z" fill="#83bed2" stroke="#69a8c2" stroke-width="6"/>
  <path d="M293 480L280 301Q278 281 296 291L431 351Q444 357 452 345L559 201Q575 180 589 202L706 328Q715 339 730 330L895 275Q916 266 919 287L931 440Q575 260 293 480Z" fill="url(#${uid}-crown-ice)" stroke="#6daec5" stroke-width="7" stroke-linejoin="round"/>
  <path d="M297 307L431 365Q449 373 461 357L571 213M595 219L701 344Q717 359 735 347L900 292" fill="none" stroke="#fff" stroke-opacity=".67" stroke-width="7" stroke-linecap="round"/>
  <path d="M293 463Q575 243 931 423L934 465Q577 289 296 506Z" fill="url(#${uid}-crown-band)"/>
  <path d="M296 466Q575 248 929 426" fill="none" stroke="#e6faff" stroke-width="7" stroke-linecap="round"/>
  <path d="M299 499Q576 281 931 459" fill="none" stroke="#6ba9c3" stroke-width="6" stroke-linecap="round"/>
  <path d="M600 345Q603 345 607 351L617 366Q620 371 616 376L604 390Q600 395 596 389L584 374Q580 370 584 365L596 350Q598 345 600 345Z" fill="#55a9ce" stroke="#e6faff" stroke-width="4"/>
  <path d="m600 350-13 20 13 3Z" fill="#b4edff"/>
  <ellipse cx="416" cy="418" rx="11" ry="15" transform="rotate(24 416 418)" fill="#d7f5ff"/><ellipse cx="817" cy="391" rx="11" ry="15" transform="rotate(-22 817 391)" fill="#d7f5ff"/>
  ${star(600, 367, .3, "#f4fcff")}${star(821, 388, .28, "#e7faff")}
 </g>${cheeks()}`;
		case "early-supporter": return `<g data-accessory="halo" data-effect="halo" data-x="630" data-y="151"><ellipse cx="630" cy="151" rx="146" ry="30" transform="rotate(-10 630 151)" fill="none" stroke="#ffdc64" stroke-width="12"/>${star(823, 105, .75)}</g>`;
		case "blaze": return `<g data-accessory="flame-crest" data-effect="flame" data-x="590" data-y="370">
  <path d="M365 421C340 365 366 300 424 255C406 275 432 270 455 242C498 201 527 180 554 153Q580 128 567 114C651 169 685 231 659 282C704 270 730 225 719 190C785 242 819 300 800 353Q575 285 365 421Z" fill="#ffb51c"/>
  <path d="M435 387Q412 347 454 312Q446 352 485 335C525 311 566 273 563 224Q630 268 606 321Q652 318 674 279Q706 316 690 344Q552 320 435 387Z" fill="#ffeb87"/>
 </g>${fx$1("ember", "<circle cx=\"790\" cy=\"226\" r=\"8\" fill=\"#ffd769\"/>", 790, 226, .2)}${fx$1("ember", "<circle cx=\"405\" cy=\"228\" r=\"6\" fill=\"#ffd769\"/>", 405, 228, .7)}`;
		case "sick": return `${cheeks("#efa0a3")}<g data-accessory="thermometer" transform="translate(713 665) rotate(-48)"><rect x="-10" y="0" width="21" height="129" rx="10" fill="#fff8ed" stroke="#b5b29d" stroke-width="4"/>${fx$1("liquid", "<path d=\"M0 67v44\" stroke=\"#df6875\" stroke-width=\"7\" stroke-linecap=\"round\"/>", 0, 111)}<circle cy="118" r="8" fill="#df6875"/></g>`;
		case "detective": return `${detectiveCap(uid)}<g data-accessory="monocle"><ellipse cx="799" cy="511" rx="112" ry="116" fill="none" stroke="#d0b995" stroke-width="9"/><circle cx="909" cy="534" r="8" fill="#b69a76"/><path data-effect="chain" d="M909 540Q951 698 918 792" fill="none" stroke="#d0b995" stroke-width="6"/>${star(899, 457, .5, "#fff0b7")}</g>`;
		case "repair": return `${cheeks()}<g data-accessory="bandage" transform="translate(760 366) rotate(-12)"><rect x="-55" y="-22" width="110" height="44" rx="19" fill="#d7a680" stroke="#b28565" stroke-width="3"/><rect x="-17" y="-20" width="34" height="40" rx="6" fill="#efc6a4"/><path d="M-39-7v14M39-7v14M-6-9v18M6-9v18" stroke="#b88c6c" stroke-width="3"/></g>${star(885, 343, .4, "#d5edf4")}`;
		case "rainy": return `<g data-accessory="rain-cloud" data-effect="cloud" data-x="398" data-y="254" fill="#b5d2dd"><circle cx="354" cy="259" r="33"/><circle cx="398" cy="234" r="44"/><circle cx="444" cy="257" r="32"/><rect x="350" y="248" width="99" height="37" rx="18"/></g><g fill="#68bce5">${fx$1("rain", "<path d=\"M364 306q-22 32 0 32t0-32\"/>", 364, 322, .16)}${fx$1("rain", "<path d=\"M416 301q-19 28 0 28t0-28\"/>", 416, 315, .66)}<path d="M906 628q-18 27 0 27t0-27"/></g>`;
		case "love": return `${cheeks("#f2a9ce")}${heart(1013, 451, .62)}${heart(268, 604, .43)}`;
		case "revived": return `${cheeks("#f5a1b1")}${star(1014, 435, .72, "#8be8b6")}${star(253, 606, .45, "#8be8b6")}`;
		case "starstruck": return `${star(1020, 450, .95, "#e8b4ec")}${star(256, 609, .7, "#e8b4ec")}${star(911, 300, .48)}`;
		case "turbo": return `<path d="m984 397 28-39-3 30 28-8-32 43 5-32Z" fill="#ffc547"/>${fx$1("speed", "<path d=\"M171 668h86M172 713h68\" stroke=\"#eda5ca\" stroke-width=\"9\" stroke-linecap=\"round\"/>", 215, 691, .2)}${fx$1("speed", "<path d=\"M1020 562h64\" stroke=\"#eda5ca\" stroke-width=\"9\" stroke-linecap=\"round\"/>", 1052, 562, .65)}`;
		case "peekaboo": return fx$1("twinkle", "<path d=\"m265 458-12-22M238 489l-21-7M1030 407l15-19M1044 439l21-5\" stroke=\"#e3ec9c\" stroke-width=\"10\" stroke-linecap=\"round\"/>", 640, 470, .3);
		case "ghost": return `${star(1034, 475, .75, "#9bc5ff")}${star(257, 640, .55, "#9bc5ff")}`;
		case "melting": return "";
		case "snowy": return fx$1("confetti", "<circle cx=\"1032\" cy=\"500\" r=\"10\" fill=\"#b9e9ff\"/>", 1032, 500, .2) + fx$1("confetti", "<circle cx=\"253\" cy=\"626\" r=\"8\" fill=\"#b9e9ff\"/>", 253, 626, .7);
		case "gold": return star(462, 902, .65, "#fff0b1") + star(831, 952, .42, "#fff0b1");
		case "porcelain": return porcelainHairpin(uid) + star(839, 962, .45, "#fff") + star(406, 415, .32, "#fff");
		case "jade": return star(430, 921, .45, "#dcffe4") + star(755, 343, .35, "#dcffe4");
		case "kintsugi": return star(842, 816, .42, "#ffe4a2") + star(719, 338, .36, "#ffe4a2");
		case "deepsea": return "<g fill=\"none\" stroke=\"#7fd6ff\" stroke-width=\"5\">" + fx$1("bubbles", "<circle cx=\"1022\" cy=\"645\" r=\"12\"/>", 1022, 645, .2) + fx$1("bubbles", "<circle cx=\"268\" cy=\"737\" r=\"9\"/>", 268, 737, .7) + "</g>";
		case "glitch": return fx$1("glitch", "<path d=\"M1018 590h40M249 692h32\" stroke=\"#64dbe5\" stroke-width=\"6\"/>", 650, 600, .1);
		case "relieved": return fx$1("sigh", "<path d=\"M992 662q29-13 48 1M1004 681q24-9 40 2\" stroke=\"#c6e5d8\" stroke-width=\"7\" fill=\"none\" stroke-linecap=\"round\"/>", 1e3, 665, .2);
		case "bored": return fx$1("sigh", "<path d=\"M1000 650q24-8 44 2\" stroke=\"#c4b6a7\" stroke-width=\"7\" fill=\"none\" stroke-linecap=\"round\"/>", 1e3, 650, .4);
		case "waiting": return star(1007, 494, .5, "#8de4df");
		case "focused": return star(1006, 470, .42, "#96bcff");
		case "squished": return fx$1("twinkle", "<path d=\"M333 405l29-21M855 337l23 22\" fill=\"none\" stroke=\"#cfc5df\" stroke-width=\"10\" stroke-linecap=\"round\"/>", 600, 370, .3);
		default: return "";
	}
}
//#endregion
//#region src/nivoSnowy.js
var element = (markup) => {
	const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
	group.innerHTML = markup;
	return group;
};
var effect = (kind, artwork, x, y, phase = 0) => `<g data-effect="${kind}" data-x="${x}" data-y="${y}" data-phase="${phase}">${artwork}</g>`;
var fleck$1 = (x, y, r, color, opacity = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" opacity="${opacity}"/>`;
var snow = (x, y, r) => `<path transform="translate(${x} ${y})" d="M0-${r}V${r}M-${r * .87}-${r * .5}L${r * .87} ${r * .5}M-${r * .87} ${r * .5}L${r * .87}-${r * .5}" fill="none" stroke="#ecfbff" stroke-width="3.5" stroke-linecap="round" opacity=".8"/>`;
var snowyMarkings = `<path d="M327 961Q430 1045 577 1029Q736 1024 891 925L910 1135H300Z" fill="#d6f5ff" opacity=".13"/>
  ${snow(443, 903, 14)}${snow(769, 969, 12)}${snow(879, 798, 9)}${fleck$1(549, 1005, 4, "#effcff")}${fleck$1(703, 885, 4, "#effcff", .7)}${fleck$1(398, 1008, 3, "#effcff", .6)}`;
var accessories = `<g data-accessory="snowman-scarf">
        ${effect("scarf-tail", `<path d="M393 816Q404 909 371 982Q414 1002 457 984Q479 913 458 834Z" fill="#bf4352"/>
          <path d="M391 929Q425 944 467 935L461 961Q421 970 382 953Z" fill="#f5ced0"/>
          <path d="M378 979l-4 19M396 986l-3 20M416 989v20M437 987l2 20M455 982l4 18" stroke="#a33246" stroke-width="7" stroke-linecap="round"/>`, 430, 835)}
        <path d="M304 751C446 858 759 816 939 657L962 728C805 903 493 932 319 824Z" fill="#cc4d5b"/>
        <path d="M317 766C466 869 770 814 942 675" fill="none" stroke="#ed8790" stroke-width="11" stroke-linecap="round"/>
        <path d="M332 818Q407 857 476 859M831 795Q897 757 950 708" fill="none" stroke="#a73648" stroke-width="7" stroke-linecap="round"/>
        <path d="M394 809Q420 805 457 824L462 870Q427 885 400 863Z" fill="#dd626e"/>
        <path d="M406 820Q422 829 450 833" fill="none" stroke="#ed8790" stroke-width="6" stroke-linecap="round"/>
      </g>
      <g data-accessory="coal-buttons" fill="#35444d">
        <path d="M653 896l17-5 15 10 3 16-13 12-18-3-9-14Z"/>
        <path d="M634 963l15-7 17 7 4 17-12 13-18-2-10-13Z"/>
        <path d="M609 1022l14-6 15 8 1 15-12 10-16-4-7-12Z"/>
        <path d="m658 902 9-2m-27 67 8-3m-34 63 7-2" fill="none" stroke="#687983" stroke-width="5" stroke-linecap="round"/>
      </g>
      ${effect("confetti", "<path d=\"M1034 564v36m-16-27 32 18m-32 0 32-18\" fill=\"none\" stroke=\"#a9d3e5\" stroke-width=\"5\" stroke-linecap=\"round\"/>", 1034, 582, .2)}
      ${effect("confetti", "<path d=\"M230 480v26m-11-20 22 13m-22 0 22-13\" fill=\"none\" stroke=\"#a9d3e5\" stroke-width=\"4\" stroke-linecap=\"round\"/>", 230, 493, .7)}`;
function replaceSnowyBeak(svg, defs, uid) {
	defs.append(element(`<filter id="${uid}-snowy-beak-removal" filterUnits="userSpaceOnUse"
   x="565" y="560" width="185" height="156" color-interpolation-filters="sRGB">
   <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  20 0 -20 0 -.15" result="warm-pixels"/>
   <feFlood flood-color="#fdfdfd"/>
   <feComposite in2="warm-pixels" operator="in"/>
 </filter>`));
	defs.querySelector(`[id="${uid}-art"]`).append(element(`<use href="#${uid}-classic-source" filter="url(#${uid}-snowy-beak-removal)"/>`));
	svg.querySelector("[data-part=\"beak\"]").innerHTML = `<g data-accessory="carrot-nose">
   <path d="M629 602C657 596 706 605 762 617C775 620 775 627 763 631C710 645 660 655 633 657C608 659 604 607 629 602Z" fill="#ff972f"/>
   <path d="M614 632C653 646 710 627 769 621C774 625 770 629 763 631C710 645 660 655 633 657C623 658 616 645 614 632Z" fill="#e96b21"/>
   <path d="M631 611Q642 607 654 609" fill="none" stroke="#ffd083" stroke-width="6" stroke-linecap="round"/>
   <path d="M672 604Q668 612 669 621M710 609Q707 615 708 621M639 648Q639 642 636 636" fill="none" stroke="#c7551b" stroke-opacity=".7" stroke-width="4" stroke-linecap="round"/>
 </g>`;
}
function applySnowyArtwork(svg, uid, { carrot = true } = {}) {
	applyClassicCoat(svg, uid, ["#62bdeb", "#97d8f9"], snowyMarkings);
	if (carrot) replaceSnowyBeak(svg, svg.querySelector("defs"), uid);
	svg.querySelector("[data-part=\"body\"]").insertAdjacentHTML("beforeend", accessories);
}
function createSnowyMotion(svg) {
	const scarf = svg.querySelector("[data-effect=\"scarf-tail\"]");
	const flakes = [...svg.querySelectorAll("[data-effect=\"confetti\"]")];
	return (time, active) => {
		const seconds = time / 1e3;
		const angle = active ? 3 * Math.sin(seconds * Math.PI * 2 / 3.6) : 0;
		scarf.setAttribute("transform", `rotate(${angle} 430 835)`);
		for (const flake of flakes) {
			const p = (seconds / 5.6 + Number(flake.dataset.phase)) % 1;
			const x = Math.sin(p * Math.PI * 2) * 12;
			flake.setAttribute("transform", active ? `translate(${x} ${p * 42})` : "");
			flake.setAttribute("opacity", active ? .8 * Math.min(1, p / .2, (1 - p) / .25) : 1);
		}
	};
}
function snowyShiver(pose, time) {
	const phase = time % 9750;
	if (phase > 1100) return pose;
	const progress = phase / 1100;
	const strength = Math.sin(Math.PI * progress) ** 2;
	return {
		...pose,
		x: pose.x + 4 * Math.sin(progress * Math.PI * 6) * strength,
		left: pose.left - 3 * strength,
		right: pose.right + 3 * strength
	};
}
//#endregion
//#region src/series/surface-patterns.js
var fleck = (x, y, r, color, opacity = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" opacity="${opacity}"/>`;
function surfaceArt(id, uid) {
	switch (id) {
		case "snowy": return snowyMarkings;
		case "blaze": return `<defs><linearGradient id="${uid}-ember-sweep" x1=".15" y1="0" x2=".8" y2="1"><stop stop-color="#ffbc36"/><stop offset="1" stop-color="#ff7310"/></linearGradient><linearGradient id="${uid}-ember-core" x2=".4" y2="1"><stop stop-color="#ffe08a"/><stop offset="1" stop-color="#ffc03c" stop-opacity=".25"/></linearGradient></defs>
  <path d="M268 1160L289 900C318 975 370 999 419 988C368 941 374 888 414 845C407 918 476 953 513 924C551 895 560 853 545 817C634 865 662 934 620 985C702 977 760 913 774 854C813 936 797 995 755 1036C854 1022 930 952 957 876L1009 1160Z" fill="url(#${uid}-ember-sweep)" opacity=".88"/>
  <path d="M355 1160L350 1025Q419 1081 500 1044C550 1021 570 980 561 943C612 985 625 1048 589 1081C680 1077 744 1048 802 1001Q789 1079 724 1110L830 1160Z" fill="url(#${uid}-ember-core)"/>
  <path d="M428 925Q447 958 475 966M727 980Q755 959 766 936" fill="none" stroke="#ffda76" stroke-width="6" stroke-linecap="round" opacity=".55"/>`;
		case "ghost": return `<defs><linearGradient id="${uid}-mist" x2="0" y2="1"><stop stop-color="#d5e8ff" stop-opacity="0"/><stop offset="1" stop-color="#d5e8ff" stop-opacity=".32"/></linearGradient></defs>
  <path d="M300 962C443 1104 519 906 661 984C746 1030 859 999 976 864L1000 1140H280Z" fill="url(#${uid}-mist)"/>
  <path d="M350 970C468 1052 522 936 639 982C733 1019 802 995 870 949" fill="none" stroke="#d5e8ff" stroke-width="8" stroke-linecap="round" opacity=".32"/>
  ${fleck(418, 897, 6, "#d5e8ff", .55)}${fleck(806, 909, 4, "#d5e8ff", .5)}`;
		case "gold": return pearlSurface(uid);
		case "glitch": return `<g fill="#42dce8" opacity=".8"><path d="M324 398h68v9h-68zM406 398h19v9h-19zM890 725h90v10h-90zM340 901h44v8h-44zM683 1010h71v8h-71z"/></g><g fill="#f45bb4" opacity=".75"><path d="M339 412h44v7h-44zM903 713h51v6h-51zM330 911h30v6h-30zM705 1022h30v6h-30z"/></g><g fill="#b6f8ff" opacity=".6"><path d="M395 398h5v9h-5zM970 739h9v5h-9zM671 1010h5v8h-5z"/></g>`;
		case "porcelain": return porcelainDetails(uid);
		case "jade": return `<defs><linearGradient id="${uid}-mineral" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#b6e1bd"/><stop offset=".55" stop-color="#6fbc98"/><stop offset="1" stop-color="#4e9e7e"/></linearGradient></defs>
  <g><path d="M325 310C429 244 478 327 559 338C622 347 654 313 707 294L748 306C686 343 651 384 578 376C482 368 447 295 360 345Z" fill="url(#${uid}-mineral)"/>
  <path d="M278 940C372 876 476 897 539 950C570 975 597 1013 648 1028C701 1046 752 1013 771 975C795 923 825 900 875 892C850 930 849 971 820 1015C770 1089 688 1129 607 1086C552 1058 536 1015 487 994C410 950 354 962 307 1006Z" fill="url(#${uid}-mineral)"/>
  <path d="M335 300C431 252 484 326 558 330Q637 353 697 297M310 954C399 904 479 935 528 976C574 1015 599 1058 657 1067Q753 1100 808 1005" fill="none" stroke="#c2e8c8" stroke-width="6" opacity=".7"/>
  <path d="M356 927Q373 888 424 874M511 960Q525 924 514 901M741 1081Q793 1089 838 1051M604 370Q603 344 627 320" fill="none" stroke="#89cfa9" stroke-width="4" opacity=".55"/>
  <path d="M870 330Q914 358 930 399L905 427Q908 370 870 330Z" fill="#a6dcb5" opacity=".5"/></g>`;
		case "kintsugi": return `<defs><linearGradient id="${uid}-seam" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fae09a"/><stop offset=".55" stop-color="#c49339"/><stop offset="1" stop-color="#edc979"/></linearGradient><filter id="${uid}-seam-soft" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="6"/></filter></defs>
  <g stroke="url(#${uid}-seam)"><g id="${uid}-seam-lines" fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="M733 260C728.8 268.2 709.2 295.2 708 309C706.8 322.8 726.5 333.5 726 343C725.5 352.5 707.2 358 705 366C702.8 374 715.7 382.3 713 391C710.3 399.7 693 413.5 689 418M958 768C947.8 774.2 912.2 790.8 897 805C881.8 819.2 870.2 839.2 867 853C863.8 866.8 882.3 876.3 878 888C873.7 899.7 850.5 908.5 841 923C831.5 937.5 822.3 957.8 821 975C819.7 992.2 834.5 1004.2 833 1026C831.5 1047.8 815.5 1092.7 812 1106M327 870C336.2 877.3 370 900.2 382 914C394 927.8 398.2 938.2 399 953C399.8 967.8 384.8 981.2 387 1003C389.2 1024.8 407.8 1070.5 412 1084" stroke-width="8"/><path d="M708 309C701 307.8 677 307.2 666 302C655 296.8 646 282 642 278M726 343C732.7 344.7 756 345.8 766 353C776 360.2 782.7 380.5 786 386M867 853C860.2 851 837.7 839.8 826 841C814.3 842.2 801.8 856.8 797 860M841 923C833.3 921.8 808 912.7 795 916C782 919.3 768.3 938.5 763 943M821 975C829.2 978.8 858.7 987.7 870 998C881.3 1008.3 885.8 1030.5 889 1037M382 914C389 910.8 412.5 897.3 424 895C435.5 892.7 446.5 899.2 451 900" stroke-width="4"/></g></g>
  <g data-effect="kintsugi-glow" opacity="0" fill="none" stroke="#ffe4a0"><use href="#${uid}-seam-lines" filter="url(#${uid}-seam-soft)"/><use href="#${uid}-seam-lines" opacity=".8"/></g>
  <path d="M898 809C893.7 816.5 874.5 840.7 872 854C869.5 867.3 881.2 883.2 883 889M402 955C400.2 962.8 392.8 994.2 391 1002" fill="none" stroke="#ffedb1" stroke-width="2" opacity=".75"/>`;
		case "squished": return `<g fill="none" stroke="#d6cce5" stroke-width="8" stroke-linecap="round" opacity=".65"><path d="M374 393Q392 370 418 365M374 421Q397 399 429 395M821 330Q844 337 855 357M815 355Q836 363 844 382"/></g>`;
		default: return "";
	}
}
//#endregion
//#region src/series/icon-gradients.js
var palettes = {
	toasty: [
		"#80502f",
		"#aa7040",
		"#d3a065"
	],
	snowy: [
		"#5bbbf0",
		"#75c8f4",
		"#94d7f8"
	],
	blaze: [
		"#ee1c02",
		"#f86903",
		"#fa9b02"
	],
	party: [
		"#6e29f8",
		"#912ff6",
		"#b937f8"
	],
	melting: [
		"#182940",
		"#304c65",
		"#546778"
	],
	sick: [
		"#387158",
		"#779b56",
		"#bbd157"
	],
	ghost: [
		"#031451",
		"#183276",
		"#446bb1"
	],
	gold: [
		"#fff3de",
		"#efddea",
		"#b6b7d9"
	],
	glitch: [
		"#110334",
		"#160725",
		"#020010"
	],
	"early-supporter": [
		"#103025",
		"#194332",
		"#235844"
	],
	porcelain: [
		"#406a9d",
		"#729bc7",
		"#91b3d8",
		"#c2dbef",
		"#a7c3df"
	],
	jade: [
		"#0b5b44",
		"#167451",
		"#328b61"
	],
	kintsugi: [
		"#1e1f23",
		"#29292e",
		"#343238"
	],
	waiting: [
		"#027598",
		"#00a6b6",
		"#01dcd1"
	],
	relieved: [
		"#41677f",
		"#78a69c",
		"#a3d3b8"
	],
	focused: [
		"#012a84",
		"#0149be",
		"#0169f6"
	],
	love: [
		"#863e67",
		"#cf62a1",
		"#ff88d2"
	],
	turbo: [
		"#341540",
		"#8f2d67",
		"#e44d83"
	],
	starstruck: [
		"#50245d",
		"#a95069",
		"#f78c42"
	],
	champion: [
		"#0a4c6b",
		"#698571",
		"#ecb74b"
	],
	sleepy: [
		"#303e79",
		"#4a5397",
		"#6a6cb9"
	],
	upsidedown: [
		"#16495b",
		"#80547d",
		"#d26a9c"
	],
	squished: [
		"#3d4170",
		"#986f95",
		"#ed9fb8"
	],
	rainy: [
		"#29474d",
		"#5f8791",
		"#90b6c3"
	],
	bored: [
		"#3e4451",
		"#6e6864",
		"#9a836f"
	],
	peekaboo: [
		"#29364d",
		"#7f8a52",
		"#d7e25a"
	],
	detective: [
		"#1a2b43",
		"#64504d",
		"#ac6648"
	],
	repair: [
		"#70432e",
		"#788a96",
		"#7ccdf2"
	],
	revived: [
		"#1896bb",
		"#37b4a3",
		"#74db8c"
	]
};
function applyIconGradient(svg, uid, skin) {
	const colors = palettes[skin];
	const gradient = svg.querySelector(`[id="${uid}-coat-gradient"]`);
	if (!colors || !gradient) return;
	const reversed = skin === "upsidedown";
	for (const [key, value] of Object.entries({
		gradientUnits: "userSpaceOnUse",
		x1: "600",
		x2: "600",
		y1: reversed ? "1100" : "210",
		y2: reversed ? "210" : "1100"
	})) gradient.setAttribute(key, value);
	const offsets = skin === "porcelain" ? [
		0,
		.34,
		.59,
		.82,
		1
	] : null;
	gradient.replaceChildren(...colors.map((color, index) => {
		const stop = document.createElementNS("http://www.w3.org/2000/svg", "stop");
		stop.setAttribute("offset", String(offsets?.[index] ?? index / (colors.length - 1)));
		stop.setAttribute("stop-color", color);
		return stop;
	}));
}
//#endregion
//#region src/series/skin-motion.js
function createSkinMotion(svg) {
	const parts = [...svg.querySelectorAll("[data-effect]")].map((node) => ({
		node,
		kind: node.dataset.effect,
		x: Number(node.dataset.x) || 0,
		y: Number(node.dataset.y) || 0,
		phase: Number(node.dataset.phase) || 0
	}));
	const clamp = (v) => Math.max(0, Math.min(1, v));
	return function renderSkinMotion(time = 0, active = false) {
		const t = active ? time / 1e3 : 0;
		for (const { node, kind, x, y, phase } of parts) {
			const wave = Math.sin(t * Math.PI * 2 / 3.6 + phase), slow = Math.sin(t * Math.PI * 2 / 5.2 + phase);
			let dx = 0, dy = 0, sx = 1, sy = 1, rotate = 0, opacity = kind === "kintsugi-glow" ? 0 : kind === "turbo-glow" ? .72 : kind === "turbo-charge" ? .18 : kind === "turbo-spark" ? .82 : 1;
			if (active) switch (kind) {
				case "kintsugi-glow":
					opacity = .82 * (.5 - .5 * Math.cos(t * Math.PI * 2 / 4.8));
					break;
				case "anger-mark":
					sx = sy = 1 + .06 * (.5 + .5 * wave);
					break;
				case "huff":
					dx = slow * 12;
					dy = -15 * (.5 + .5 * wave);
					opacity = .6 + .4 * (.5 + .5 * wave);
					break;
				case "digital-fragment": {
					const pulse = (t + phase) % 6;
					dx = pulse < .24 ? Math.sin(pulse / .24 * Math.PI * 2) * 12 : 0;
					opacity = .65 + .35 * (.5 + .5 * wave);
					break;
				}
				case "ghost-veil":
					node.setAttribute("d", ghostVeilPath(wave * 12));
					break;
				case "ghost-mote":
					dy = slow * 18;
					dx = wave * 6;
					opacity = .55 + .3 * (.5 + .5 * wave);
					break;
				case "peek-cloth":
				case "blanket": {
					const p = t % 7;
					const lift = p < 1.4 ? (1 - Math.cos(p / 1.4 * Math.PI)) / 2 : p < 2.1 ? 1 : p < 3.8 ? (1 + Math.cos((p - 2.1) / 1.7 * Math.PI)) / 2 : 0;
					dy = -(kind === "peek-cloth" ? 42 : 110) * lift;
					break;
				}
				case "peek-leaf":
					rotate = wave * (phase ? -3 : 3);
					break;
				case "steam":
					dy = -12 * (.5 + .5 * slow);
					opacity = .45 + .4 * (.5 + .5 * wave);
					break;
				case "scarf-tail":
					rotate = wave * 3;
					break;
				case "turbo-glow": {
					const pulse = Math.sin(Math.PI * clamp(t % 5.4 / .82)) ** 2;
					sx = sy = 1 + .2 * pulse;
					opacity = .72 + .28 * pulse;
					break;
				}
				case "turbo-charge":
					opacity = .18 + .72 * Math.sin(Math.PI * clamp(t % 5.4 / 1.2)) ** 2;
					break;
				case "turbo-spark": {
					const charge = .5 + .5 * Math.sin(t * Math.PI * 2 / 2.8 + phase);
					opacity = .42 + .58 * charge;
					dx = (x < 624 ? -1 : 1) * 7 * charge;
					dy = -4 * charge;
					break;
				}
				case "turbo-breath": {
					const charge = .5 - .5 * Math.cos(t * Math.PI * 2 / 4.8);
					sx = sy = .8 + .5 * charge;
					opacity = .12 + .88 * charge;
					break;
				}
				case "turbo-core":
					opacity = .22 + .78 * (.5 - .5 * Math.cos(t * Math.PI * 2 / 4.8));
					break;
				case "turbo-discharge": {
					const progress = clamp((t + phase) % 2.4 / 1.2);
					const charge = Math.sin(Math.PI * progress) ** 2;
					opacity = charge;
					dx = (x < 624 ? -1 : 1) * 24 * progress;
					dy = -20 * progress;
					sx = sy = .88 + .12 * charge;
					break;
				}
				case "cupid-wing":
					rotate = wave * 5;
					break;
				case "orbit-star":
					dy = wave * 7;
					rotate = slow * 8;
					break;
				case "thought":
					dy = slow * 7;
					break;
				case "sprout":
					rotate = wave * 2.5;
					break;
				case "wisp":
					sx = 1 + wave * .015;
					sy = 1 + slow * .025;
					break;
				case "sleep": {
					const p = (t / 4.8 + phase) % 1;
					dx = 22 * p;
					dy = -90 * p;
					opacity = .85 * clamp(p / .18) * clamp((1 - p) / .25);
					sx = sy = .88 + .18 * p;
					break;
				}
				case "heart": {
					const p = (t / 5.4 + phase) % 1;
					dx = Math.sin(p * Math.PI) * 12;
					dy = -50 * p;
					opacity = .85 * clamp(p / .2) * clamp((1 - p) / .25);
					sx = sy = .82 + .2 * Math.sin(p * Math.PI);
					break;
				}
				case "hairpin-drop":
					rotate = slow * 5;
					break;
				case "twinkle":
					sx = sy = .76 + .24 * (.5 + .5 * wave);
					opacity = .45 + .55 * (.5 + .5 * wave);
					rotate = slow * 8;
					break;
				case "halo":
					dy = slow * 10;
					rotate = wave * .9;
					break;
				case "cloud":
					dx = slow * 5;
					dy = wave * 4;
					break;
				case "rain": {
					const p = (t / 2.8 + phase) % 1;
					dx = -8 * p;
					dy = 58 * p;
					opacity = .85 * clamp(p / .14) * clamp((1 - p) / .25);
					break;
				}
				case "flame":
					sx = 1 + wave * .018;
					sy = 1 + wave * .045;
					rotate = slow * .6;
					break;
				case "ember": {
					const p = (t / 3.8 + phase) % 1;
					dx = 8 * Math.sin(p * Math.PI);
					dy = -54 * p;
					sx = sy = 1 - p * .4;
					opacity = .75 * Math.sin(p * Math.PI);
					break;
				}
				case "confetti": {
					const p = (t / 5.6 + phase) % 1;
					dx = Math.sin(p * Math.PI * 2) * 12;
					dy = p * 42;
					rotate = p * 30;
					opacity = .8 * clamp(p / .2) * clamp((1 - p) / .25);
					break;
				}
				case "chain":
					node.setAttribute("d", `M909 540Q${951 + wave * 7} 698 ${918 + wave * 9} 792`);
					break;
				case "liquid":
					sy = .92 + .08 * (.5 + .5 * slow);
					break;
				case "pom":
					dy = wave * 2.5;
					dx = slow * 1.8;
					break;
				case "drop": {
					const p = (t / 5 + phase) % 1;
					dy = 22 * p;
					sy = .92 + .18 * p;
					opacity = .45 + .35 * Math.sin(p * Math.PI);
					break;
				}
				case "speed": {
					const p = (t / 4.4 + phase) % 1;
					dx = -24 * p;
					opacity = .7 * clamp(p / .15) * clamp((1 - p) / .3);
					break;
				}
				case "sigh": {
					const p = (t / 6.4 + phase) % 1;
					dx = 24 * p;
					dy = -12 * p;
					sx = sy = .8 + .35 * p;
					opacity = .48 * Math.sin(p * Math.PI) ** 2;
					break;
				}
				case "bubbles": {
					const p = (t / 5.8 + phase) % 1;
					dx = 7 * Math.sin(p * Math.PI * 2);
					dy = -70 * p;
					sx = sy = .8 + .3 * p;
					opacity = .7 * clamp(p / .2) * clamp((1 - p) / .25);
					break;
				}
				case "glitch": {
					const p = (t / 7.2 + phase) % 1;
					dx = p > .79 && p < .85 ? 2 * Math.sin((p - .79) / .06 * Math.PI) : 0;
					opacity = .55 + .35 * (.5 + .5 * slow);
					break;
				}
			}
			if (!active && kind === "chain") node.setAttribute("d", "M909 540Q951 698 918 792");
			if (!active && kind === "ghost-veil") node.setAttribute("d", ghostVeilPath());
			node.setAttribute("transform", `translate(${dx} ${dy}) translate(${x} ${y}) rotate(${rotate}) scale(${sx} ${sy}) translate(${-x} ${-y})`);
			node.setAttribute("opacity", String(opacity));
		}
	};
}
//#endregion
//#region src/series/sick-details.js
var compress = `<g data-accessory="cool-compress" transform="translate(570 358) rotate(-17) scale(1.4 1.5)">
 <path d="M-108-25Q0-44 108-25L103 25Q0 40-103 25Z" fill="#477b77" opacity=".18" transform="translate(0 7)"/>
 <path d="M-108-25Q0-44 108-25L103 25Q0 40-103 25Z" fill="#c5e8e9" stroke="#78b3b5" stroke-width="4" stroke-linejoin="round"/>
 <path d="M-96-22Q0-36 96-22L94-9Q0-22-94-9Z" fill="#eaf8f5"/>
 <path d="M-85 17Q0 28 85 17M-81-20-84 17M75-20 78 17" fill="none" stroke="#98cccd" stroke-width="3" stroke-linecap="round"/>
</g>`;
var tissue = `<g data-accessory="tissue-box" transform="translate(251 793) rotate(-9)">
 <path d="M-82-20-48-45H93Q102-45 102-35V45L66 77-82 67Z" fill="#8fbcb7" stroke="#6f9f99" stroke-width="4" stroke-linejoin="round"/>
 <path d="M-82-20-48-45H93Q102-45 102-35L66-10Z" fill="#d9ece4" stroke="#8fbcb7" stroke-width="3" stroke-linejoin="round"/>
 <path d="M-82-20 66-10V77L-72 67Q-82 66-82 55Z" fill="#b9d8cb" stroke="#8fbcb7" stroke-width="3" stroke-linejoin="round"/>
 <path d="M-69-8 53 0M-69 54 52 64" fill="none" stroke="#d9eade" stroke-width="3" stroke-linecap="round"/>
 <ellipse cx="9" cy="-29" rx="39" ry="8" fill="#6f9891" transform="rotate(-4 9 -29)"/>
 <path d="M-18-29Q-37-58-41-100Q-19-90-1-117Q9-91 39-103Q28-64 28-30Z" fill="#fffdf3" stroke="#c3d8ce" stroke-width="3" stroke-linejoin="round"/>
 <path d="M-1-108Q-9-68 7-34M-32-90Q-15-73-8-55" fill="none" stroke="#dce9df" stroke-width="3" stroke-linecap="round"/>
 <path d="M-7 42C-38 24-22 7-7 21C8 8 24 25-7 42Z" fill="#f4faf0"/>
</g>`;
var sniffle = `<g data-accessory="sniffle" fill="none" stroke="#a0b8a2" stroke-width="6" stroke-linecap="round"><path d="M975 674q23-12 42 2M983 694q19-6 31 3"/></g>`;
var clamp = (value) => Math.max(0, Math.min(1, value));
var smooth = (value) => {
	const p = clamp(value);
	return p * p * (3 - 2 * p);
};
var sickEyeSqueeze = (phase) => smooth((phase - .18) / .22) * (1 - smooth((phase - .68) / .28));
function mountSickCare(svg) {
	const motion = svg.querySelector("[data-part=\"motion\"]");
	motion.insertAdjacentHTML("beforeend", compress + sniffle);
	const box = document.createElementNS("http://www.w3.org/2000/svg", "g");
	box.dataset.accessory = "held-box-layer";
	box.innerHTML = tissue;
	motion.append(box);
	const flipper = svg.querySelector("[data-part=\"left-flipper\"]");
	const puff = svg.querySelector("[data-accessory=\"sniffle\"]");
	return (pose, phase, active) => {
		box.setAttribute("transform", flipper.getAttribute("transform") || "");
		box.setAttribute("visibility", pose.peek ? "hidden" : "visible");
		const progress = clamp((phase - .35) / 1.2);
		puff.setAttribute("opacity", active ? String(Math.sin(progress * Math.PI) ** 2 * .65) : "0");
		puff.setAttribute("transform", `translate(${progress * 25} ${-progress * 12})`);
	};
}
//#endregion
//#region src/series/skin-gestures.js
var SKIN_MOTIONS = {
	classic: [
		"Small wave",
		"轻轻挥手",
		"wave",
		1.5
	],
	deepsea: [
		"Original gentle float",
		"原版轻柔漂浮",
		"drift",
		2.4
	],
	snowy: [
		"Tiny shiver",
		"轻轻打颤",
		"shiver",
		1.1
	],
	blaze: [
		"Ember lift",
		"火光轻跃",
		"lift",
		1.3
	],
	party: [
		"Party bounce",
		"派对弹跳",
		"bounce",
		1.2
	],
	melting: [
		"Shelter the flame",
		"护住火光",
		"settle",
		2
	],
	sick: [
		"Small sniffle",
		"轻轻吸鼻",
		"sniffle",
		1.2
	],
	ghost: [
		"Ghostly sway",
		"幽灵摇摆",
		"sway",
		2.6
	],
	gold: [
		"Pearl presentation",
		"展示珍珠",
		"turn",
		2
	],
	glitch: [
		"Tiny glitch",
		"小小错位",
		"glitch",
		.8
	],
	"early-supporter": [
		"Grateful bow",
		"感谢点头",
		"bow",
		1.8
	],
	porcelain: [
		"Gentle tilt",
		"轻轻歪头",
		"tilt",
		2
	],
	jade: [
		"Calm breath",
		"平静呼吸",
		"breathe",
		2.8
	],
	kintsugi: [
		"Steady nod",
		"坚定点头",
		"nod",
		1.6
	],
	waiting: [
		"Curious lean",
		"好奇探身",
		"curious",
		1.8
	],
	relieved: [
		"Relaxed exhale",
		"放松呼气",
		"exhale",
		2.4
	],
	focused: [
		"Writing notes",
		"写笔记",
		"writing",
		8
	],
	love: [
		"Shy sway",
		"害羞摇摆",
		"shy",
		2.2
	],
	turbo: [
		"Quick spring",
		"快速轻弹",
		"spring",
		1
	],
	starstruck: [
		"Wonder lift",
		"惊喜仰望",
		"wonder",
		2
	],
	champion: [
		"Proud lift",
		"骄傲挺身",
		"proud",
		1.8
	],
	sleepy: [
		"Drowsy nod",
		"困倦点头",
		"drowsy",
		2.6
	],
	upsidedown: [
		"Upside-down wiggle",
		"倒立轻摇",
		"wiggle",
		2.2
	],
	toasty: [
		"Cozy cup lift",
		"暖暖举杯",
		"cup-lift",
		2.8
	],
	squished: [
		"Soft squish",
		"软软一压",
		"squish",
		1.8
	],
	rainy: [
		"Rainy shrug",
		"雨中耸肩",
		"shrug",
		1.6
	],
	bored: [
		"Little sigh and slump",
		"叹气垂肩",
		"sigh",
		2.5
	],
	peekaboo: [
		"Little peek",
		"探头看看",
		"peek",
		1.6
	],
	detective: [
		"Look around",
		"四处观察",
		"look",
		2.2
	],
	repair: [
		"Careful wave",
		"小心挥手",
		"careful-wave",
		1.8
	],
	revived: [
		"Fresh little hop",
		"活力小跳",
		"hop",
		1.2
	]
};
var ids = Object.keys(SKIN_MOTIONS);
function skinGesturePhase(id, time = 0, replay = false) {
	const index = ids.indexOf(id), period = 6.4 + index % 4 * .4;
	return (time / 1e3 + (replay ? 0 : index % 5 * .22)) % period;
}
function applySkinGesture(id, pose) {
	const p = { ...pose };
	if (!pose.skinMotion) return p;
	const spec = SKIN_MOTIONS[id];
	if (!spec) return p;
	const duration = spec[3];
	const phase = skinGesturePhase(id, pose.skinTimeMs || 0, pose.skinReplay);
	if (phase > duration) return p;
	const u = phase / duration, e = Math.sin(Math.PI * u) ** 2, w = Math.sin(Math.PI * 2 * u) * e;
	switch (spec[2]) {
		case "wave":
			p.left += 28 * Math.sin(Math.PI * 3 * u) * e;
			p.right -= 6 * e;
			break;
		case "drift":
			p.x += 9 * w;
			p.y -= 9 * e;
			p.left += 3 * e;
			p.right -= 3 * e;
			break;
		case "huff":
			p.rotate += 3 * w;
			p.y += 12 * e;
			p.left -= 9 * e;
			p.right += 9 * e;
			break;
		case "shiver":
			p.x += 4 * Math.sin(u * Math.PI * 6) * e;
			p.left -= 3 * e;
			p.right += 3 * e;
			break;
		case "lift":
			p.y -= 25 * e;
			p.left += 12 * e;
			p.right -= 12 * e;
			break;
		case "bounce":
			p.y -= 30 * e;
			p.left += 15 * e;
			p.right -= 18 * e;
			break;
		case "settle":
			p.y += 7 * e;
			p.sy *= 1 - .012 * e;
			p.sx *= 1 + .01 * e;
			break;
		case "sniffle":
			p.rotate += 3 * w;
			p.y += 10 * e;
			p.left += 12 * e;
			p.blink = Math.max(p.blink, sickEyeSqueeze(phase));
			break;
		case "sway":
			p.x += 20 * w;
			p.rotate += 3 * w;
			break;
		case "turn":
			p.rotate -= 3 * e;
			p.right -= 16 * e;
			p.y -= 10 * e;
			break;
		case "glitch":
			p.x += 10 * Math.sin(Math.PI * 4 * u) * e;
			p.left += 7 * e;
			p.right -= 7 * e;
			break;
		case "bow":
			p.y += 18 * e;
			p.rotate += 4 * e;
			p.left += 10 * e;
			p.right -= 10 * e;
			break;
		case "tilt":
			p.rotate -= 4.5 * e;
			p.right -= 8 * e;
			break;
		case "breathe":
			p.y -= 12 * e;
			p.left += 8 * e;
			p.right -= 8 * e;
			break;
		case "cup-lift":
			p.left += 14 * e;
			p.rotate -= 2.5 * e;
			p.y -= 7 * e;
			break;
		case "nod":
			p.rotate += 3.5 * e;
			p.y += 12 * e;
			p.right -= 8 * e;
			break;
		case "curious":
			p.rotate -= 5 * e;
			p.right -= 14 * e;
			break;
		case "exhale":
			p.y += 16 * e;
			p.left -= 9 * e;
			p.right += 9 * e;
			break;
		case "ready":
			p.rotate += 3 * e;
			p.y += 8 * e;
			p.left += 14 * e;
			p.right -= 10 * e;
			break;
		case "shy":
			p.rotate += 2.4 * w;
			p.left -= 3 * e;
			break;
		case "spring":
			p.y -= 28 * e;
			p.left += 13 * e;
			p.right -= 13 * e;
			break;
		case "wonder":
			p.y -= 20 * e;
			p.rotate -= 3 * e;
			p.right -= 14 * e;
			break;
		case "proud":
			p.y -= 20 * e;
			p.left += 18 * e;
			p.right -= 18 * e;
			break;
		case "drowsy":
			p.rotate += 5 * e;
			p.y += 14 * e;
			p.left -= 7 * e;
			p.blink = Math.max(p.blink, .55 * e);
			break;
		case "wiggle":
			p.rotate += 6 * w;
			p.left += 12 * e;
			p.right -= 12 * e;
			break;
		case "squish":
			p.sx *= 1 + .035 * e;
			p.sy *= 1 - .035 * e;
			p.y += 15 * e;
			break;
		case "shrug":
			p.left += 18 * e;
			p.right -= 18 * e;
			p.y -= 10 * e;
			break;
		case "sigh":
			p.y += 18 * e;
			p.rotate += 3 * e;
			p.left -= 12 * e;
			p.right += 12 * e;
			break;
		case "peek":
			p.y -= 20 * e;
			p.left += 14 * e;
			p.right -= 14 * e;
			break;
		case "look":
			p.rotate += 5 * w;
			p.x += 12 * w;
			p.left += 8 * e;
			break;
		case "careful-wave":
			p.left += 22 * Math.sin(Math.PI * 2 * u) * e;
			p.rotate -= 2 * e;
			break;
		case "hop":
			p.y -= 32 * e;
			p.left += 16 * e;
			p.right -= 18 * e;
			break;
	}
	return p;
}
//#endregion
//#region src/series/blaze-flame.js
function flameShape(sway, lift) {
	return `M351 453 C281 433 242 390 248 337
    C254 293 ${283 + sway * .34} 281 ${280 + sway * .45} 241
    C${276 + sway * .7} ${206 - lift * .4} ${244 + sway} ${173 - lift} ${214 + sway} ${160 - lift}
    C${291 + sway} ${155 - lift} ${366 + sway * .55} 192 392 246
    C411 283 408 299 437 312 C449 288 451 267 437 249
    C503 261 519 304 552 311 C593 322 632 302 658 289
    C625 340 565 346 513 357 C446 372 396 407 351 453Z`;
}
function flameCore(sway, lift) {
	return `M349 434 C296 402 281 361 297 320
    C311 285 ${326 + sway * .43} 250 ${285 + sway * .75} ${209 - lift * .45}
    C${353 + sway * .35} 228 357 276 374 310 C392 345 436 359 479 347
    C430 367 389 395 349 434Z`;
}
//#endregion
//#region src/series/blaze-details.js
function mountBlaze(svg, id) {
	const ref = (name) => `url(#${id}-${name})`;
	applyClassicCoat(svg, id, ["#ff6924", "#9e2030"]);
	svg.querySelector("defs").insertAdjacentHTML("beforeend", `
    <linearGradient id="${id}-fire" gradientUnits="userSpaceOnUse" x1="268" y1="156" x2="495" y2="389">
      <stop stop-color="#ffec9b"/><stop offset=".33" stop-color="#ffba4f"/>
      <stop offset=".69" stop-color="#ff811d"/><stop offset="1" stop-color="#ec421b"/>
    </linearGradient>
    <linearGradient id="${id}-core" gradientUnits="userSpaceOnUse" x1="290" y1="220" x2="373" y2="425">
      <stop stop-color="#fff3b9"/><stop offset=".62" stop-color="#ffd870"/><stop offset="1" stop-color="#ff9b42"/>
    </linearGradient>`);
	svg.querySelector("[data-part=\"motion\"]").insertAdjacentHTML("beforeend", `
    <g aria-hidden="true">
      <path data-comet-flame fill="${ref("fire")}"/>
      <path data-comet-core fill="${ref("core")}"/>
      <g data-comet-embers fill="#ffd271">
        <path d="M184 229 Q206 234 207 254 Q191 250 184 229Z"/>
        <circle cx="342" cy="143" r="9"/>
        <path d="M701 239 Q715 221 727 228 Q721 241 701 239Z"/>
      </g>
    </g>`);
	const flame = svg.querySelector("[data-comet-flame]");
	const core = svg.querySelector("[data-comet-core]");
	const embers = svg.querySelector("[data-comet-embers]");
	return (pose, time, active, flicker = true) => {
		const sway = active ? Math.sin(time / 210) * 10 - pose.sparkle * 28 : 0;
		const lift = active ? Math.sin(time / 155) * 7 + pose.sparkle * 19 : 0;
		const flutter = flicker && active ? 14 * Math.sin(time / 97) + 6 * Math.sin(time / 51) : 0;
		const heat = flicker && active ? 12 * Math.sin(time / 123) + 7 * Math.sin(time / 67) : 0;
		flame.setAttribute("d", flameShape(sway + flutter, lift + heat));
		core.setAttribute("d", flameCore(sway + flutter * .6, lift + heat * .75));
		core.setAttribute("opacity", String(flicker && active ? .88 + .1 * Math.sin(time / 125) : 1));
		embers.setAttribute("transform", `translate(${sway * .55} ${-lift * 1.5})`);
		embers.setAttribute("opacity", String(.75 + (active ? Math.cos(time / 210) * .15 : 0)));
	};
}
//#endregion
//#region src/series/renderer.js
var group = (markup) => {
	const node = document.createElementNS("http://www.w3.org/2000/svg", "g");
	node.innerHTML = markup;
	return node;
};
function makeSeriesSkin(host, id, uid, { jadeDragon = true } = {}) {
	const rig = createRig(host, _nivo_body_default, uid, "Nivo");
	const svg = host.querySelector("svg");
	svg.dataset.seriesSkin = id;
	const motion = svg.querySelector("[data-part=\"motion\"]");
	const blaze = id === "blaze" ? mountBlaze(svg, uid) : null;
	if (!blaze) {
		applyClassicCoat(svg, uid, ["#123e89", "#123e89"], surfaceArt(id, uid));
		applyIconGradient(svg, uid, id);
		const accessories = group(classicAccessories(id, uid));
		accessories.dataset.seriesAccessories = id;
		motion.append(accessories);
	}
	if (id === "porcelain") motion.prepend(group(porcelainHairpinBack(uid)));
	if (id === "gold") motion.querySelector("[data-part=\"right-flipper\"]").append(group(pearlSeashell(uid)));
	if (id === "party") {
		motion.append(group(partySunglasses));
		motion.querySelector("[data-part=\"right-flipper\"]").append(group(partyWineGlass));
	}
	if (id === "ghost") {
		svg.querySelector("defs").append(group(`<linearGradient id="${uid}-ghost-fade" gradientUnits="userSpaceOnUse" x1="0" y1="760" x2="0" y2="1110"><stop stop-color="white"/><stop offset=".5" stop-color="#b3b3b3"/><stop offset="1" stop-color="#242424"/></linearGradient><mask id="${uid}-ghost-body-fade" maskUnits="userSpaceOnUse" x="0" y="0" width="1254" height="1254" style="mask-type:luminance"><rect width="1254" height="1254" fill="url(#${uid}-ghost-fade)"/></mask>`));
		const plumage = group("");
		const parts = [
			"left-flipper",
			"right-flipper",
			"body"
		].map((part) => motion.querySelector(`[data-part="${part}"]`));
		parts[0].before(plumage);
		plumage.append(...parts);
		plumage.setAttribute("mask", `url(#${uid}-ghost-body-fade)`);
	}
	if (id === "ghost" || id === "glitch") {
		svg.querySelector("defs").append(group(`<filter id="${uid}-aura" x="-15%" y="-15%" width="130%" height="130%"><feMorphology in="SourceAlpha" operator="dilate" radius="5" result="edge"/><feGaussianBlur in="edge" stdDeviation="${id === "glitch" ? 2 : 8}" result="soft"/><feFlood flood-color="${id === "ghost" ? "#a4c7ef" : "#b12cae"}"/><feComposite in2="soft" operator="in"/></filter>`));
		const aura = group(`<use href="#${uid}-classic-source" filter="url(#${uid}-aura)"/>`);
		if (id === "ghost") aura.setAttribute("mask", `url(#${uid}-ghost-body-fade)`);
		motion.prepend(aura);
	}
	const jade = id === "jade" && jadeDragon ? applyJade(svg, uid) : null;
	const focused = id === "focused" ? mountFocusedWriting(svg, uid) : null;
	const sick = id === "sick" ? mountSickCare(svg) : null;
	const animate = createSkinMotion(svg);
	return { render(pose, time, active) {
		const gestureActive = active && !pose.peek && !pose.happy && !(sick && pose.reacting);
		rig.render(focused ? focused.pose(pose, time, active) : applySkinGesture(id, {
			...pose,
			skinTimeMs: time,
			skinMotion: gestureActive
		}));
		sick?.(pose, skinGesturePhase(id, time, pose.skinReplay), gestureActive);
		focused?.render(pose, time, active);
		jade?.(time, active);
		blaze?.(pose, time, active);
		animate(time, active);
	} };
}
//#endregion
//#region src/series/catalog.js
var SERIES_WORLDS = {
	porcelain: {
		day: ["#edf5fe", "#f9f8f1"],
		night: ["#152238", "#232f46"],
		ink: "#5e8ec5",
		motif: "blossom",
		note: "Cobalt blossoms, a porcelain glow, and a gently swaying hairpin."
	},
	jade: {
		day: ["#e2efe5", "#f4f6e8"],
		night: ["#102b26", "#193c32"],
		ink: "#71ab87",
		motif: "jade",
		note: "A little jade dragon with soft horns and a gently curling tail."
	},
	kintsugi: {
		day: ["#eee9df", "#faf5eb"],
		night: ["#212127", "#302d2a"],
		ink: "#c19b52",
		motif: "seam",
		note: "Golden seams and quiet glints. Every repair belongs to the story."
	},
	gold: {
		day: ["#f5eaf2", "#edf2fb"],
		night: ["#28233c", "#32354b"],
		ink: "#b5a0ce",
		motif: "pearl",
		note: "Pearlescent light, shell-like curves, and a little pearl to treasure."
	},
	snowy: {
		day: ["#e0f2fc", "#f5faff"],
		night: ["#15283e", "#233e52"],
		ink: "#85bddb",
		motif: "snow",
		note: "Snow drifts, a red scarf, and Nivo’s tiny winter shiver."
	},
	rainy: {
		day: ["#e2edf0", "#f3f7f7"],
		night: ["#172a33", "#253b46"],
		ink: "#88aebe",
		motif: "rain",
		note: "Soft rain, little puddles, and a companion for cloudy days."
	},
	melting: {
		day: ["#c9d9df", "#f3e4c9"],
		night: ["#192b41", "#354f60"],
		ink: "#ce985d",
		motif: "spark",
		note: "A watch hut in a snowy pass. A copper lantern glows beside the door."
	},
	blaze: {
		day: ["#ffe7ce", "#fff6e8"],
		night: ["#302329", "#442c2c"],
		ink: "#e5a15b",
		motif: "ember",
		note: "Warm ember light and a small flame that keeps going."
	},
	sleepy: {
		day: ["#eceafa", "#f8f5fd"],
		night: ["#1b213c", "#303655"],
		ink: "#aaa6d6",
		motif: "moon",
		note: "A crescent moon, sleepy stars, and a soft nod toward rest."
	},
	sick: {
		day: ["#e7efdd", "#f6f8eb"],
		night: ["#172c27", "#2b4031"],
		ink: "#8faa63",
		motif: "steam",
		note: "A cooling cloth, a little tissue box, and a gentle sniffle. Take it gently."
	},
	relieved: {
		day: ["#e5f0e8", "#f8f7ee"],
		night: ["#1b302f", "#2c4340"],
		ink: "#8bb5a2",
		motif: "steam",
		note: "A warm mug, rising steam, and a little space to exhale."
	},
	focused: {
		day: ["#e4edfc", "#f5f8fd"],
		night: ["#14233e", "#24385a"],
		ink: "#7f9fda",
		motif: "orbit",
		note: "Clear glasses and a little notebook. One small thing at a time."
	},
	love: {
		day: ["#f7e3ee", "#fff3f5"],
		night: ["#342138", "#4c2e47"],
		ink: "#cf8bae",
		motif: "heart",
		note: "A heart-sealed letter carried on soft pink wings."
	},
	party: {
		day: ["#eee2fc", "#fff0ee"],
		night: ["#2c2042", "#44305b"],
		ink: "#b093d2",
		motif: "confetti",
		note: "A tiny party hat, floating confetti, and a toast to showing up."
	},
	starstruck: {
		day: ["#f4e5ed", "#fff0df"],
		night: ["#28203d", "#493046"],
		ink: "#cf9f7f",
		motif: "star",
		note: "A golden constellation and a small moment of wonder."
	},
	champion: {
		day: ["#e1eef0", "#fcf2d9"],
		night: ["#17313d", "#324147"],
		ink: "#c0aa65",
		motif: "laurel",
		note: "Golden laurels, ocean light, and Nivo standing a little taller."
	},
	ghost: {
		day: ["#e8ecf8", "#f5f5fc"],
		night: ["#141d35", "#242e48"],
		ink: "#9baed6",
		motif: "wisp",
		note: "A drifting veil, moonlit wisps, and a friendly little ghost."
	},
	glitch: {
		day: ["#eee7f8", "#e6f4f7"],
		night: ["#181325", "#28203d"],
		ink: "#aa87be",
		motif: "pixel",
		note: "Cyan and pink fragments, a pixel antenna, and a tiny digital hiccup."
	}
};
var hasSeriesWorld = (id) => Object.hasOwn(SERIES_WORLDS, id);
//#endregion
//#region src/assets/emberkeeper.svg?raw
var emberkeeper_default = "<svg xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" viewBox=\"0 0 256 256\">\n  <defs>\n    <linearGradient id=\"night\" x2=\".65\" y2=\"1\"><stop stop-color=\"#182940\"/><stop offset=\".62\" stop-color=\"#304c65\"/><stop offset=\"1\" stop-color=\"#546778\"/></linearGradient>\n    <radialGradient id=\"light\"><stop stop-color=\"#ffc176\" stop-opacity=\".94\"/><stop offset=\".46\" stop-color=\"#ffab56\" stop-opacity=\".46\"/><stop offset=\"1\" stop-color=\"#ff9c4a\" stop-opacity=\"0\"/></radialGradient>\n    <linearGradient id=\"wool\" x2=\".8\" y2=\"1\"><stop stop-color=\"#29445a\"/><stop offset=\".54\" stop-color=\"#47727b\"/><stop offset=\"1\" stop-color=\"#223e55\"/></linearGradient>\n    <linearGradient id=\"copper\" x2=\".82\" y2=\"1\"><stop stop-color=\"#b06647\"/><stop offset=\".45\" stop-color=\"#f9c384\"/><stop offset=\".7\" stop-color=\"#c18157\"/><stop offset=\"1\" stop-color=\"#82503f\"/></linearGradient>\n    <linearGradient id=\"glass\" x2=\".3\" y2=\"1\"><stop stop-color=\"#814939\"/><stop offset=\".55\" stop-color=\"#f2a052\"/><stop offset=\"1\" stop-color=\"#ffe098\"/></linearGradient>\n  </defs>\n  <rect data-sky=\"\" width=\"256\" height=\"256\" fill=\"url(#night)\"/>\n  <g data-portrait=\"\">\n    <path data-scarf-tails=\"\" d=\"M42 173Q63 193 106 201L69 225Q45 224 31 211L43 198Q38 187 42 173ZM123 202Q174 200 214 172L226 205Q201 223 154 226Z\" fill=\"url(#wool)\" stroke=\"#203b50\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n    <image xlink:href=\"CLASSIC_FACE\" width=\"256\" height=\"256\"/>\n    <g data-scarf=\"\" stroke-linejoin=\"round\">\n      <path d=\"M17 143C35 177 70 193 126 195C178 197 219 177 240 143C238 160 228 177 213 188C185 209 149 213 125 212C70 211 34 191 20 164Q15 155 17 143Z\" fill=\"url(#wool)\" stroke=\"#213d50\" stroke-width=\"1.7\"/>\n      <path d=\"M27 162C47 188 81 204 126 205C164 205 205 195 227 166\" fill=\"none\" stroke=\"#93b6af\" stroke-width=\"1.7\" stroke-dasharray=\"3.4 4.5\" stroke-linecap=\"round\"/>\n      <circle cx=\"141\" cy=\"203\" r=\"4.2\" fill=\"url(#copper)\" stroke=\"#674a3d\" stroke-width=\"1\"/>\n    </g>\n  </g>\n  <g transform=\"translate(5 34)\">\n  <g data-lantern=\"\">\n    <ellipse data-glow=\"\" cx=\"203\" cy=\"183\" rx=\"67\" ry=\"70\" fill=\"url(#light)\"/>\n    <g stroke=\"#593c38\" stroke-width=\"2.7\" stroke-linejoin=\"round\">\n      <path d=\"M188 151Q179 133 190 121Q202 111 213 122Q222 132 215 151\" fill=\"none\" stroke-width=\"6\"/>\n      <path d=\"M188 148Q182 132 192 123Q202 115 212 125\" fill=\"none\" stroke=\"#dfa375\" stroke-width=\"2.4\"/>\n      <path d=\"M181 157H224L221 199Q204 211 185 199Z\" fill=\"url(#glass)\"/>\n      <path data-flame=\"\" d=\"M204 197C187 194 190 184 195 176Q195 183 200 184Q204 176 201 164C218 176 219 192 204 197Z\" fill=\"#fff1ac\" stroke=\"none\"/>\n      <path d=\"M187 158L190 198M219 158L216 198\" stroke=\"url(#copper)\" stroke-width=\"3.2\"/>\n      <path d=\"M175 158L186 146L192 142H213L219 147L230 158Q204 164 175 158Z\" fill=\"url(#copper)\"/>\n      <path d=\"M184 198Q203 204 222 198L225 205Q207 215 182 207Z\" fill=\"url(#copper)\"/>\n    </g>\n  </g>\n  </g>\n</svg>\n";
//#endregion
//#region src/nivoMelting.js
function keeperArtwork(uid, face = "") {
	return emberkeeper_default.replaceAll("id=\"", "id=\"" + uid + "-").replaceAll("url(#", "url(#" + uid + "-").replace(/<rect data-sky[^>]+\/>/, "").replace(/<image[^>]+\/>/, face ? "<image href=\"" + face + "\" width=\"256\" height=\"256\"/>" : "");
}
function keeperHomeScarf(uid) {
  return `
    <path d="M388 758Q431 774 469 784L433 860Q404 858 385 846L391 812L372 824L363 816Z" fill="url(#${uid}-wool)" stroke="#243e50" stroke-width="5"/>
    <path d="M327 665C354 745 434 789 551 784C694 788 845 732 915 612Q927 591 931 566Q946 584 942 606C931 722 743 829 560 829C441 832 352 797 328 729Q317 698 327 665Z" fill="url(#${uid}-wool)" stroke="#243e50" stroke-width="5"/>
    <path d="M337 709C377 794 460 816 557 815C707 815 855 746 915 657" fill="none" stroke="#98b9b0" stroke-width="4.4" stroke-dasharray="9 12" stroke-linecap="round"/>
    <circle cx="648" cy="807" r="10" fill="url(#${uid}-copper)" stroke="#684c40" stroke-width="3"/>`;
}
function mountMeltingSkin(svg, uid) {
	applyClassicCoat(svg, uid, ["#263f55", "#617d85"], "");
	const body = svg.querySelector("[data-part=\"body\"]");
	const flipper = svg.querySelector("[data-part=\"right-flipper\"]");
	const art = new DOMParser().parseFromString(keeperArtwork(uid + "-keeper"), "image/svg+xml");
	svg.querySelector("defs").append(...Array.from(art.querySelector("defs").children));
	const scarf = art.querySelector("[data-scarf]");
	scarf.innerHTML = keeperHomeScarf(uid + "-keeper");
	body.append(scarf);
	const lantern = art.querySelector("[data-lantern]");
	const holder = lantern.parentNode;
	holder.setAttribute("transform", "translate(1054 847) scale(2.05) translate(-202 -118)");
	flipper.prepend(holder);
	const glow = lantern.querySelector("[data-glow]");
	return (time, active, peek = false) => {
		const phase = active ? time / 640 : 0;
		holder.setAttribute("visibility", peek ? "hidden" : "visible");
		lantern.setAttribute("transform", "rotate(" + Math.sin(phase) * 3.5 + " 202 118)");
		glow.setAttribute("opacity", String(.84 + .12 * Math.cos(phase * 2)));
	};
}
function meltingPose(pose, time) {
	const shelter = (1 - Math.cos(time / 1050)) / 2;
	return {
		...pose,
		x: pose.x + 4 * shelter,
		rotate: (pose.rotate || 0) + 2 * shelter
	};
}
//#endregion
//#region src/assets/love-letter/letter.webp?inline
var letter_default = "data:image/webp;base64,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";
//#endregion
//#region src/assets/love-letter/upper-bill.png?inline
var upper_bill_default = "data:image/png;base64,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";
//#endregion
//#region src/nivoIconSkins.js
var skins = {
	love: {
		coat: ["#8d3556", "#ee8485"],
		duration: 2.2,
		period: 9.3,
		offset: 1.88
	},
	melting: {
		coat: ["#263f55", "#617d85"],
		duration: 2,
		period: 9.3,
		offset: 2.82
	}
};
var hasIconSkinArtwork = (appearance) => Object.hasOwn(skins, appearance);
var fx = (kind, art, x, y, phase = 0) => `<g data-effect="${kind}" data-x="${x}" data-y="${y}" data-phase="${phase}">${art}</g>`;
function cupidWings() {
	return `${fx("cupid-wing", `<path d="M350 776C278 789 218 761 180 717C148 679 153 644 177 654C196 665 217 678 240 683C198 650 183 604 205 596C223 590 246 632 280 652C259 625 257 601 276 603C302 608 332 675 365 715Z" fill="#fff2f7" stroke="#d5afd0" stroke-width="6" stroke-linejoin="round"/>
  <path d="M189 702Q237 745 297 741M223 647Q253 689 301 698" fill="none" stroke="#e9c9e0" stroke-width="7" stroke-linecap="round"/>`, 350, 735)}
  ${fx("cupid-wing", `<path d="M924 735C1019 731 1082 697 1124 646C1146 620 1141 597 1122 605C1102 616 1082 627 1062 630C1103 603 1138 545 1116 533C1096 522 1072 570 1041 594C1058 568 1055 545 1039 548C1013 550 980 617 927 664Z" fill="#fff2f7" stroke="#d5afd0" stroke-width="6" stroke-linejoin="round"/>
  <path d="M1109 632Q1060 682 1001 691M1090 580Q1067 623 1010 650" fill="none" stroke="#e9c9e0" stroke-width="7" stroke-linecap="round"/>`, 940, 692, Math.PI)}`;
}
function mountNivoIconSkin(svg, uid, appearance) {
	if (appearance === "melting") return mountMeltingSkin(svg, uid);
	applyClassicCoat(svg, uid, skins[appearance].coat);
	const motion = svg.querySelector("[data-part=\"motion\"]");
	if (appearance === "love") {
		motion.insertAdjacentHTML("afterbegin", cupidWings());
		motion.querySelector("[data-part=\"beak\"]").insertAdjacentHTML("beforeend", `<g data-accessory="love-letter" transform="translate(621 641) rotate(-28)"><image href="${letter_default}" x="-284" y="-4" width="288" height="158"/></g><image href="${upper_bill_default}" x="565" y="562" width="179" height="135"/>`);
	}
	const effects = [...motion.querySelectorAll("[data-effect]")].map((node) => ({
		node,
		kind: node.dataset.effect,
		x: Number(node.dataset.x),
		y: Number(node.dataset.y),
		phase: Number(node.dataset.phase)
	}));
	return (time, active) => {
		for (const { node, x, y, phase } of effects) if (!active) node.removeAttribute("transform");
		else node.setAttribute("transform", `rotate(${5 * Math.sin(time / 3600 * Math.PI * 2 + phase)} ${x} ${y})`);
	};
}
function nivoIconSkinPose(appearance, pose, time, replay = false) {
	if (appearance === "melting") return meltingPose(pose, time);
	const { duration, period, offset } = skins[appearance];
	const elapsed = (time / 1e3 + (replay ? 0 : offset)) % period;
	if (elapsed > duration) return pose;
	const progress = elapsed / duration;
	const ease = Math.sin(Math.PI * progress) ** 2;
	if (appearance === "love") return {
		...pose,
		rotate: pose.rotate + 2.4 * Math.sin(Math.PI * 2 * progress) * ease,
		left: pose.left - 3 * ease
	};
	return {
		...pose,
		y: pose.y + 7 * ease,
		sy: pose.sy * (1 - .012 * ease),
		sx: pose.sx * (1 + .01 * ease)
	};
}
//#endregion
//#region \0website-nivo-skins
var heroLooks = [
	{
		"id": "classic",
		"name": "Classic"
	},
	{
		"id": "deepsea",
		"name": "Deep-Sea"
	},
	{
		"id": "snowy",
		"name": "Snowy"
	},
	{
		"id": "blaze",
		"name": "Cinder"
	},
	{
		"id": "party",
		"name": "Party"
	},
	{
		"id": "melting",
		"name": "Emberkeeper"
	},
	{
		"id": "sick",
		"name": "Sick"
	},
	{
		"id": "ghost",
		"name": "Ghost"
	},
	{
		"id": "gold",
		"name": "Pearl"
	},
	{
		"id": "glitch",
		"name": "Glitch"
	},
	{
		"id": "porcelain",
		"name": "Porcelain"
	},
	{
		"id": "jade",
		"name": "Jade"
	},
	{
		"id": "kintsugi",
		"name": "Kintsugi"
	},
	{
		"id": "focused",
		"name": "Focused"
	},
	{
		"id": "love",
		"name": "Love"
	},
	{
		"id": "starstruck",
		"name": "Starstruck"
	},
	{
		"id": "champion",
		"name": "Champion"
	},
	{
		"id": "sleepy",
		"name": "Sleepy"
	},
	{
		"id": "rainy",
		"name": "Rainy"
	}
];
function makeClassicSkin(host, look, uid) {
	const id = look.id;
	if ((hasSeriesWorld(id) || id === "early-supporter") && id !== "snowy" && !hasIconSkinArtwork(id)) {
		const rig = makeSeriesSkin(host, id, uid);
		return { render(pose) {
			rig.render({
				...pose,
				reacting: !!pose.skinReacting
			}, pose.skinTimeMs || 0, !!pose.skinMotion);
		} };
	}
	const rig = createRig(host, _nivo_body_default, uid, "Nivo", id);
	const svg = host.querySelector("svg");
	let motion;
	if (id === "snowy") {
		applySnowyArtwork(svg, uid);
		motion = createSnowyMotion(svg);
	} else if (hasIconSkinArtwork(id)) motion = mountNivoIconSkin(svg, uid, id);
	return { render(pose) {
		const time = pose.skinTimeMs || 0;
		const animate = !!pose.skinMotion && !pose.peek;
		if (animate && !pose.skinReacting) {
			if (id === "snowy") pose = snowyShiver(pose, time);
			else if (motion) pose = nivoIconSkinPose(id, pose, time);
		}
		rig.render(pose);
		motion?.(time, animate, pose.peek);
	} };
}
//#endregion
export { heroLooks, makeClassicSkin };
