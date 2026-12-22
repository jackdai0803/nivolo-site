// Refresh website thumbnails and inspection tiles from the app's current artwork.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const site = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const app = path.resolve(process.env.NIVOLO_APP_PATH || path.join(site, '../pebble-app'));
const sharp = createRequire(path.join(app, 'package.json'))('sharp');
const source = fs.readFileSync(path.join(app, 'src/App.jsx'), 'utf8').split('const MASCOT_ICON_LOOKS')[0];
const icons = [...source.matchAll(/\{ id: "([^"]+)",\s*name: "([^"]+)"[^\n]+/g)].filter(m => !m[0].includes('retired: true')).map(m => m[1]);
const jpg = new Set(['early-supporter','porcelain','jade','kintsugi','deepsea']);
const selected = new Set(process.argv.slice(2));
for (const id of icons.filter(id => !selected.size || selected.has(id))) {
 const websiteId = id === 'upsidedown' ? 'upside_down' : id;
 const useNative = id === "tai-chi" || id === "focused";
 const preview = path.join(app, useNative ? `native/IconOriginals.xcassets/AppIcon-${id}.appiconset/AppIcon-${id}.png` : `src/assets/appicons/${id}.png`);
 const native = path.join(app, `ios/App/App/Assets.xcassets/AppIcon-${id}.appiconset/AppIcon-${id}.png`);
 const master = useNative ? preview : fs.existsSync(native) ? native : preview;
 if (id === 'focused') {
  // Keep the native coat separate from the moving glasses and pencil.
  const sync = (from, to) => fs.copyFileSync(path.join(app, 'native', from), path.join(site, 'assets', to));
  sync('tools/focused-art.mjs', 'focused-art.js');
  sync('Nivolo/Resources/LakeStories/lake-coat-focused.webp', 'focused-coat.webp');
  sync('Nivolo/Resources/MascotThemes/midnight-lake-coat-focused.webp', 'midnight-materials/focused-coat.webp');
 }
 await sharp(preview).resize(256,256).png().toFile(path.join(site, `assets/icons/${websiteId}.png`));
 for (const [suffix, size] of [['',512],['-lg',1024]]) {
  const image = sharp(master).resize(size,size);
  const extension = jpg.has(id) ? 'jpg' : 'webp';
  await (jpg.has(id) ? image.jpeg({quality:94}) : image.webp({quality:94})).toFile(path.join(site, `assets/icons-3d/${websiteId}${suffix}.${extension}`));
 }
}
if (!selected.size) for (const file of fs.readdirSync(path.join(app,'src/assets/flowers')).filter(f => f.endsWith('.png'))) {
 await sharp(path.join(app,'src/assets/flowers',file)).resize(256,256).webp({quality:94}).toFile(path.join(site,'assets/flowers',file.replace('.png','-icon.webp')));
}
fs.mkdirSync(path.join(site,'assets/myths'),{recursive:true});
if (!selected.size) for (const file of fs.readdirSync(path.join(app,'src/assets/myths')).filter(f => f.endsWith('.png'))) {
 await sharp(path.join(app,'src/assets/myths',file)).resize(256,256).webp({quality:94}).toFile(path.join(site,'assets/myths',file.replace('.png','-icon.webp')));
}
if (!selected.size) for (const file of ['index.html','collection.html','launch.html'].filter(f => fs.existsSync(path.join(site,f)))) {
 const target=path.join(site,file);
 let html=fs.readFileSync(target,'utf8');
 html=html.replace(/(assets\/(?:icons\/[^"?]+\.png|flowers\/[^"?]+-icon\.webp))(?:\?v=[^"\s]+)?/g,'$1?v=20261109');
 fs.writeFileSync(target,html);
}
console.log(`Exported ${selected.size || icons.length} current app icons${selected.size ? "" : " and all flower thumbnails"}.`);
