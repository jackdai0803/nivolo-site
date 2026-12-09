// Static markup keeps all nine chapters readable before their previews load.
import fs from 'node:fs';
import {collections} from '../assets/nivo-collections.js';
import {chapters,looks,destinations} from '../assets/collection-chapters-data.js';
const escape=value=>String(value).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const icon=id=>`assets/icons/${id}.png?v=${id==='blaze'?'cinder-20261202':id==='glitch'?'glitch-face-20261130':id==='tai-chi'?'tai-chi-classic-fit-20261207':id==='gold'?'20261120-icon-contrast':'20261110-classic-eyes'}`;
function chapter(group){const data=chapters[group.id],id=data.representative,look=looks[id],destination=destinations[group.id];return `<section class="collection-chapter section" id="${destination}" data-chapter="${group.id}" style="--chapter-paper:${data.color};--chapter-accent:${data.accent}" aria-labelledby="${destination}-title">
  <div class="wrap">
    <header class="chapter-heading"${group.id==='originals'?' id="collection"':''}><p class="chapter-eyebrow" data-chapter-copy="collection">${escape(group.name)}</p><h2 id="${destination}-title" data-chapter-copy="title">${escape(data.title[0])}</h2><p data-chapter-copy="intro">${escape(data.intro[0])}</p></header>
    <div class="chapter-feature">
      <div class="chapter-showcase"><div class="chapter-stage" data-look="${id}" data-night="false" id="${destination}-stage" role="img" aria-label="${escape(look[0])} Nivo"><img class="chapter-world" alt="" hidden/><img class="chapter-fallback" src="${icon(id)}" width="256" height="256" alt="" loading="lazy"/><div class="chapter-nivo" aria-hidden="true"></div></div>
      <div class="chapter-toolbar"><div class="chapter-light"><button type="button" data-chapter-light="day" data-chapter-copy="day" aria-pressed="true" disabled>Day</button><button type="button" data-chapter-light="night" data-chapter-copy="night" aria-pressed="false" disabled>Midnight</button></div><button type="button" class="chapter-pause btn-moonlit btn-moonlit--quiet" data-chapter-pause aria-pressed="false" disabled>Pause Nivo</button></div></div>
      <div class="chapter-story"><p class="chapter-access"></p><div class="chapter-identity"><img src="${icon(id)}" width="64" height="64" alt="" loading="lazy"/><div><small data-chapter-copy="matching">Nivo + matching app icon</small><h3>${escape(look[0])}</h3></div></div><p class="chapter-note">${escape(look[2])}</p><div class="chapter-picker" role="group" aria-label="Choose a Nivo">${group.ids.map(lookId=>`<button type="button" class="chapter-choice" data-chapter-choice="${lookId}" aria-pressed="${lookId===id}" aria-controls="${destination}-stage" disabled><img src="${icon(lookId)}" width="64" height="64" alt="" loading="lazy"/><span>${escape(looks[lookId][0])}</span></button>`).join('\n')}</div><button type="button" class="chapter-inspect" disabled>Explore icon ↗</button>${group.id==='supporters'?'<p class="chapter-terms" data-chapter-copy="terms">Any paid membership counts. Free trials and launch-list signups do not reserve a place.</p>':''}</div>
    </div><p class="chapter-announcement sr-only" aria-live="polite" aria-atomic="true"></p>
  </div>
</section>`;}
const file=new URL('../collection.html',import.meta.url);
// The Collection page is off the site (2026-12-08), so there is nothing to write the chapters into.
if(!fs.existsSync(file)){console.log('No collection.html: the Collection page is off the site, nothing to build.');process.exit(0);}
let html=fs.readFileSync(file,'utf8');
const replace=(tag,content)=>{const pattern=new RegExp(`<!-- ${tag}:start -->[\\s\\S]*?<!-- ${tag}:end -->`);if(!pattern.test(html))throw Error(`Missing ${tag} markers`);html=html.replace(pattern,`<!-- ${tag}:start -->\n${content}\n<!-- ${tag}:end -->`)};
replace('collection-chapters',collections.filter(c=>chapters[c.id]&&c.id!=='supporters').map(chapter).join('\n'));replace('supporter-chapter',chapter(collections.find(c=>c.id==='supporters')));
fs.writeFileSync(file,html);console.log('Built seven collection chapters.');
