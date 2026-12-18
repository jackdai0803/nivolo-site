// Snapshot only current production Nivo looks; icon IDs and names come from the app.
import { readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const site = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const app = resolve(site, '../pebble-app');
const { build } = await import(pathToFileURL(resolve(app, 'node_modules/vite/dist/node/index.js')));
const { hasSeriesWorld } = await import(pathToFileURL(resolve(app, 'src/series/catalog.js')));
const source = readFileSync(resolve(app, 'src/App.jsx'), 'utf8').split('const MASCOT_ICON_LOOKS')[0];
const looks = [...source.matchAll(/\{ id: "([^"]+)",\s*name: "([^"]+)"[^\n]+/g)]
  .filter(match => !match[0].includes('retired: true'))
  .map(([, id, name]) => ({ id, name }))
  .filter(({ id }) => ['classic', 'deepsea', 'love'].includes(id) || hasSeriesWorld(id));
const modulePath = file => JSON.stringify(resolve(app, 'src', file));
await build({ configFile: false, root: site, logLevel: 'warn', plugins: [{
  name: 'website-nivo-snapshot', enforce: 'pre',
  // Focused has its own native-derived rig. Leave the older Capacitor
  // drawing out of website snapshots, including its notebook and hand.
  transform(code, id) {
    if (!id.startsWith(resolve(app, 'src/series') + '/')) return;
    if (id.endsWith('/renderer.js')) return code
      .replace(/^import .* from '\.\/focused-details\.js';\n/m, '')
      .replace(/^ const focused = .*\n/m, '')
      .replace('focused ? focused.pose(pose, time, active) : ', '')
      .replace(/^  focused\?\.render.*\n/m, '');
    if (id.endsWith('/signature-details.js') || id.endsWith('/classic-accessories.js')) return code
      .replace(/^import .* from '\.\/focused-details\.js';\n/m, '')
      .replace(/^ case 'focused':return (focusedAccessories|star)\(.*\n/gm, '');
    if (id.endsWith('/catalog.js')) return code.replace('Clear glasses and a little notebook.', 'Round glasses and a pencil tucked behind one hinge.');
    if (id.endsWith('/skin-gestures.js')) return code.replace(
      "['Writing notes','写笔记','writing',8]", "['Thoughtful nod','专注点头','nod',2.94]");
  },
  resolveId(id) {
    if (id.startsWith('./focused.js?')) return { id, external: true };
    if (id.endsWith('website-nivo-skins')) return '\0website-nivo-skins';
    if (id.endsWith('/nivo_body.png')) return '\0nivo-body';
  },
  load(id) {
    if (id === '\0nivo-body') return 'export default new URL("./nivo-body.webp", import.meta.url).href;';
    if (id === '\0website-nivo-skins') return `
      import { makeFocusedSkin } from './focused.js?v=focused-pencil-20261217';
      import { createRig } from ${modulePath('nivoRig.js')};
      import { makeSeriesSkin } from ${modulePath('series/renderer.js')};
      import { hasSeriesWorld } from ${modulePath('series/catalog.js')};
      import { hasIconSkinArtwork, mountNivoIconSkin, nivoIconSkinPose } from ${modulePath('nivoIconSkins.js')};
      import { applySnowyArtwork, createSnowyMotion, snowyShiver } from ${modulePath('nivoSnowy.js')};
      import body from ${modulePath('assets/nivo_body.png')};
      export const heroLooks = ${JSON.stringify(looks)};
      export function makeClassicSkin(host, look, uid, { midnight = false } = {}) {
        const id = look.id;
        if (id === 'focused') return makeFocusedSkin(host, uid, createRig, midnight);
        if ((hasSeriesWorld(id) || id === 'early-supporter') && id !== 'snowy' && !hasIconSkinArtwork(id)) {
          const rig = makeSeriesSkin(host, id, uid);
          return { render(pose) { rig.render({ ...pose, reacting: !!pose.skinReacting }, pose.skinTimeMs || 0, !!pose.skinMotion); } };
        }
        const rig = createRig(host, body, uid, 'Nivo', id);
        const svg = host.querySelector('svg');
        let motion;
        if (id === 'snowy') { applySnowyArtwork(svg, uid); motion = createSnowyMotion(svg); }
        else if (hasIconSkinArtwork(id)) motion = mountNivoIconSkin(svg, uid, id);
        return { render(pose) {
          const time = pose.skinTimeMs || 0;
          const animate = !!pose.skinMotion && !pose.peek;
          if (animate && !pose.skinReacting) {
            if (id === 'snowy') pose = snowyShiver(pose, time);
            else if (motion) pose = nivoIconSkinPose(id, pose, time);
          }
          rig.render(pose);
          motion?.(time, animate, pose.peek);
        } };
      }`;
  }
}], build: { emptyOutDir: false, outDir: resolve(site, 'assets'), minify: false,
 lib: { entry: 'website-nivo-skins', formats: ['es'], fileName: () => 'nivo-skins.js' } } });
console.log(`Exported ${looks.length} current production looks.`);
await import('./export-deepsea-idle.mjs');
