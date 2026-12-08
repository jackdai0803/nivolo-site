import { withHomeAction } from './home-action-art.js?v=home-character-motion-20261201';
import { withPearlToss } from './pearl-toss.js?v=home-shell-toss-20261201';
import {switchTaiChiCoat,taiChiBlinkTime,withTaiChiCoat} from './tai-chi/motion.js?v=tai-chi-blink-20261201';
import { mountPaintedMotion } from './painted-motion.js?v=love-letter-20261207';
import { welcomePose } from './edition-motion.js?v=chat-store-20261205';
import {collections} from './nivo-collections.js?v=20261111-mythic';
import {chapters,looks,destinations} from './collection-chapters-data.js?v=design-review-20261206';
import {unlocks,worlds} from './collection-unlocks.js?v=love-letter-20261207';
import {createRig,applyClassicCoat,blinkAt,idleAt,neutralPose} from './nivo-rig.js?v=feather-flick-20261129';
import {withLightweightIdle} from './nivo-idle.js?v=steadier-deepsea-glow-20261203';
const cn=()=>document.documentElement.lang.startsWith('zh');
const copy={
 en:{matching:'Nivo + matching app icon',day:'Day',night:'Midnight',pause:'Pause Nivo',play:'Play Nivo',inspect:'Explore icon ↗',retry:'Reload preview',error:'The preview could not load. Try again.',terms:'Any paid membership counts. Free trials and launch-list signups do not reserve a place.',choose:'Choose a Nivo',selected:' selected',free:'Yours from the start',plus:'Included with Nivolo Plus',krill:'{n} Krill',streak:'{n}-day streak',goal:'Complete a goal',freeze:'Use a streak freeze',comeback:'Return after a break',early:'Log before 8 AM',nightUnlock:'Log after midnight',bigday:'5 actions in one day',count:'{n} actions total',supporter:'For the first 20 paying members'},
 zh:{matching:'Nivo 与配套应用图标',day:'日间',night:'午夜',pause:'暂停 Nivo',play:'播放 Nivo',inspect:'探索图标 ↗',retry:'重新加载预览',error:'预览暂时无法加载，请重试。',terms:'任何付费会员方案均可。免费试用与加入上线通知名单不占名额。',choose:'选择 Nivo',selected:'已选中',free:'从一开始就属于你',plus:'Nivolo Plus 会员包含',krill:'{n} 磷虾',streak:'连续记录 {n} 天',goal:'完成一个目标',freeze:'使用一次连续记录保护',comeback:'休息后重新开始',early:'上午 8 点前记录',nightUnlock:'午夜后记录',bigday:'一天内记录 5 次行动',count:'累计 {n} 次行动',supporter:'献给最初 20 位付费会员'}
};
const t=(key,n)=>copy[cn()?'zh':'en'][key]?.replace('{n}',n) || key;
const icon=id=>id==='blaze'?'assets/icons/blaze.png?v=cinder-20261202':id==='glitch'?'assets/icons/glitch.png?v=glitch-face-20261130':id==='tai-chi'?'assets/icons/tai-chi.png?v=tai-chi-classic-fit-20261207':id==='melting'?'assets/icons/melting.png?v=emberkeeper-scarf-20261201':id==='gold'?'assets/icons/gold.png?v=20261120-icon-contrast':['rainy','sleepy','sick'].includes(id)?`assets/icons/${id}.png?v=20261113-smooth-beak`:id==='love'?'assets/icons/love.png?v=love-letter-20261207':`assets/icons/${id}.png?v=${["jade","porcelain","champion","relieved"].includes(id)?'20261113-retina':'20261110-classic-eyes'}`;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let rendererPromise;
function renderer(){return rendererPromise ||= import('./nivo-skins.js?v=love-letter-20261207').catch(error=>{rendererPromise=null;throw error})}
const controllers=new Map();let serial=0;
for(const section of document.querySelectorAll('[data-chapter]')){
 const group=collections.find(c=>c.id===section.dataset.chapter),data=chapters[group.id];
 const stage=section.querySelector('.chapter-stage'),host=section.querySelector('.chapter-nivo'),background=section.querySelector('.chapter-world'),pause=section.querySelector('[data-chapter-pause]'),inspect=section.querySelector('.chapter-inspect');
 const buttons=[...section.querySelectorAll('[data-chapter-choice]')];
 const coatButton=document.createElement('button');
 coatButton.type='button';
 coatButton.style.cssText='position:absolute;inset:24% 25% 17%;z-index:6;background:transparent;border:0;border-radius:50%;cursor:pointer';
 stage.append(coatButton);
 coatButton.addEventListener('click',()=>{
  const ink=host.querySelector('[data-tai-chi-ink]');
  if(!ink)return;
  switchTaiChiCoat(Number(ink.getAttribute('opacity')));
  draw();
 });
 let selected=data.representative,night=false,paused=false,visible=false,api,rig,loading,failed=false,elapsed=0,previous=null,frame=0,motion;
 function text(){
  section.querySelectorAll('[data-chapter-copy]').forEach(el=>{const key=el.dataset.chapterCopy;el.textContent=key==='collection'?(cn()?group.zh:group.name):['title','intro'].includes(key)?data[key][cn()?1:0]:t(key)});
  const taiChiReady=selected==='tai-chi'&&!!rig;
  coatButton.hidden=!taiChiReady;
  coatButton.setAttribute('aria-label',cn()?'切换 Nivo 的颜色':'Switch Nivo’s coat');
  if(taiChiReady)stage.removeAttribute('role');else stage.setAttribute('role','img');
  const look=looks[selected],name=look[cn()?1:0];stage.setAttribute('aria-label',`${name} Nivo`);
  section.querySelector('.chapter-identity h3').textContent=name;section.querySelector('.chapter-identity img').src=icon(selected);
  section.querySelector('.chapter-note').textContent=failed?t('error'):look[cn()?3:2];
  const unlock=unlocks[selected];section.querySelector('.chapter-access').textContent=unlock?t(unlock.type==='night'?'nightUnlock':unlock.type,unlock.n):t('supporter');
  buttons.forEach(button=>{button.querySelector('span').textContent=looks[button.dataset.chapterChoice][cn()?1:0];button.setAttribute('aria-pressed',String(selected===button.dataset.chapterChoice))});
  section.querySelector('.chapter-picker').setAttribute('aria-label',t('choose'));
  pause.textContent=t(paused?'play':'pause');pause.setAttribute('aria-pressed',String(paused));pause.hidden=reduced.matches;
  inspect.textContent=t(failed?'retry':'inspect');
  section.querySelectorAll('[data-chapter-light]').forEach(button=>button.setAttribute('aria-pressed',String((button.dataset.chapterLight==='night')===night)));
 }
 function draw(){
  if(!rig)return;
  const pose=reduced.matches?neutralPose():welcomePose(idleAt(elapsed),selected,elapsed);
  if(selected==='tai-chi'&&!reduced.matches)pose.blink=blinkAt(taiChiBlinkTime(elapsed));
  pose.skinTimeMs=elapsed;
  pose.skinMotion=!reduced.matches;
  rig.render(pose);
 }
 function tick(now){frame=0;if(previous!==null)elapsed+=Math.min(50,now-previous);previous=now;draw();if(visible&&!paused&&!document.hidden&&!reduced.matches)frame=requestAnimationFrame(tick)}
 function resume(){motion?.setPaused(paused);cancelAnimationFrame(frame);frame=0;previous=null;draw();if(rig&&visible&&!paused&&!document.hidden&&!reduced.matches)frame=requestAnimationFrame(tick)}
 function world(){
  stage.dataset.look=selected;
  stage.dataset.night=String(night);
  const world=worlds[selected];
  stage.setAttribute('data-painted-home','');
  background.hidden=false;
  background.src=`assets/${night?'painted-midnight-homes':'painted-homes'}/${selected}.webp?v=${selected==='love'?'love-letter-20261207':'quiet-foregrounds-20261203'}`;
  motion?.destroy();
  background.style.objectPosition='center 14%';
  motion=mountPaintedMotion(stage,selected,{night,before:host,paused,artwork:background.src,cropY:'14%'});
  const colors=world?.[night?'night':'day'] || (selected==='deepsea'?(night?['#10223e','#194367']:['#c9e9ed','#6d9eaf']):selected==='early-supporter'?(night?['#342c31','#66513f']:['#f4e8c8','#dcc996']):(night?['#1c3045','#46627b']:['#e4eff5','#c7dde5']));
  stage.style.setProperty('--scene-top',colors[0]);
  stage.style.setProperty('--scene-bottom',colors[1]);
 }
 function taiChiPortrait(){
  const uid='chapter-tai-chi-'+(++serial);
  const face=createRig(host,'assets/nivo-body.webp?v=feather-flick-20261129',uid,'Tai Chi Nivo');
  return withTaiChiCoat(face,host.querySelector('svg'),uid,applyClassicCoat);
 }
 function select(id,announce=false){if(!group.ids.includes(id))return;selected=id;elapsed=0;if(api){rig=id==="tai-chi"?taiChiPortrait():withLightweightIdle(api.makeClassicSkin(host,{id},`chapter-nivo-${++serial}`),host,id);if(id==='gold')rig=withPearlToss(rig,host);else rig=withHomeAction(rig,host,id);host.querySelector('svg').setAttribute('aria-hidden','true');stage.dataset.ready='true'}world();text();resume();if(announce)section.querySelector('.chapter-announcement').textContent=looks[id][cn()?1:0]+t('selected')}
 async function load(){if(api)return;if(loading)return loading;loading=(async()=>{try{const module=await renderer();const image=new Image();image.src=new URL('./nivo-body.webp?v=feather-flick-20261129',import.meta.url);await image.decode();api=module;failed=false;select(selected);section.querySelectorAll('button').forEach(b=>b.disabled=false)}catch{failed=true;inspect.disabled=false;text()}finally{loading=null}})();return loading}
 buttons.forEach(button=>button.addEventListener('click',()=>select(button.dataset.chapterChoice,true)));
 pause.addEventListener('click',()=>{paused=!paused;text();resume()});
 section.querySelectorAll('[data-chapter-light]').forEach(button=>button.addEventListener('click',()=>{night=button.dataset.chapterLight==='night';world();text()}));
 inspect.addEventListener('click',()=>{if(failed){load();return}document.dispatchEvent(new CustomEvent('nivo-icon-inspect',{detail:{source:section.querySelector('.chapter-identity img'),choice:section.querySelector('[aria-pressed="true"][data-chapter-choice] img'),id:selected,name:looks[selected][cn()?1:0],story:looks[selected][cn()?3:2]}}))});
 new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting))load()},{rootMargin:'350px'}).observe(section);
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;resume()}).observe(stage);
 document.addEventListener('visibilitychange',resume);window.addEventListener('pagehide',()=>cancelAnimationFrame(frame));window.addEventListener('pageshow',resume);reduced.addEventListener('change',()=>{text();resume()});
 controllers.set(group.id,{text,async reveal(id){section.scrollIntoView({block:'start',behavior:reduced.matches?'instant':'smooth'});await load();select(id,true);buttons.find(b=>b.dataset.chapterChoice===id)?.focus({preventScroll:true})}});
 select(selected);
}
function reveal(id){const group=collections.find(c=>c.ids.includes(id));if(!group)return false;showEdition(group.id);const controller=controllers.get(group.id);if(controller)controller.reveal(id);else document.getElementById(destinations[group.id])?.scrollIntoView({block:'start',behavior:reduced.matches?'instant':'smooth'});return true}
document.addEventListener('nivo-look-select',event=>{if(reveal(event.detail.id))event.preventDefault()});
document.querySelector('.benefit-icon-preview')?.addEventListener('click',event=>{if(!event.metaKey&&!event.ctrlKey&&!event.shiftKey&&!event.altKey){event.preventDefault();reveal('snowy')}});
new MutationObserver(()=>controllers.forEach(c=>c.text())).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
// The six standard editions share one place on the page and a tab row picks which shows.
// Mythic and Flower stay full showcases. Without JavaScript all six stay visible in a row.
const FOLDED=['originals','treasures','weather','feelings','celebrations','oddities'];
const folded=FOLDED.map(id=>document.getElementById(destinations[id]));
let showEdition=()=>false;
if(folded.every(Boolean)){
 const tabs=document.createElement('div');tabs.className='chapter-tabs';tabs.setAttribute('role','tablist');
 const tabButtons=FOLDED.map(id=>{const b=document.createElement('button');b.type='button';b.setAttribute('role','tab');b.id='chapter-tab-'+id;b.setAttribute('aria-controls',destinations[id]);b.dataset.edition=id;tabs.append(b);return b});
 const eyebrows=folded.map(section=>{section.dataset.tabbed='';section.setAttribute('role','tabpanel');const p=document.createElement('p');p.className='chapter-eyebrow chapter-set';section.querySelector('.chapter-heading h2').before(p);return p});
 const label=()=>{tabs.setAttribute('aria-label',cn()?'收藏系列':'Collection editions');tabButtons.forEach(b=>{const g=collections.find(c=>c.id===b.dataset.edition);b.textContent=cn()?g.zh:g.name});eyebrows.forEach(p=>{p.textContent=cn()?`收藏 · ${FOLDED.length} 个系列`:`The collection · ${FOLDED.length} editions`})};
 let current=null;
 showEdition=(id,{keepRow=false,focus=false}={})=>{const index=FOLDED.indexOf(id);if(index<0)return false;if(id===current)return true;
  const before=keepRow&&tabs.isConnected?tabs.getBoundingClientRect().top:null;current=id;
  folded.forEach((section,i)=>section.toggleAttribute('data-tab-hidden',i!==index));
  folded[index].querySelector('.chapter-heading').append(tabs);
  tabButtons.forEach((b,i)=>{b.setAttribute('aria-selected',String(i===index));b.tabIndex=i===index?0:-1});
  const tab=tabButtons[index];tabs.scrollLeft=tab.offsetLeft-(tabs.clientWidth-tab.offsetWidth)/2;
  // Keep the tab row under the finger while the chapter above it changes height.
  if(before!==null){const shift=tabs.getBoundingClientRect().top-before;if(Math.abs(shift)>1)window.scrollBy(0,shift)}
  if(focus)tab.focus({preventScroll:true});
  return true};
 tabButtons.forEach((b,i)=>b.addEventListener('click',()=>showEdition(FOLDED[i],{keepRow:true})));
 tabs.addEventListener('keydown',event=>{const i=tabButtons.indexOf(document.activeElement);if(i<0)return;
  const next={ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:FOLDED.length-1}[event.key];if(next===undefined)return;event.preventDefault();
  showEdition(FOLDED[(next+FOLDED.length)%FOLDED.length],{keepRow:true,focus:true})});
 // Links into a folded edition (#weather-edition, #collection, …) open its tab first, so the browser can scroll to it.
 const editionOf=hash=>{let target=null;try{target=hash.length>1&&document.getElementById(decodeURIComponent(hash.slice(1)))}catch{}const i=target?folded.findIndex(section=>section.contains(target)):-1;return i<0?null:{id:FOLDED[i],target}};
 document.addEventListener('click',event=>{const link=event.target.closest?.('a[href^="#"]');const hit=link&&editionOf(link.getAttribute('href'));if(hit)showEdition(hit.id)},true);
 window.addEventListener('hashchange',()=>{const hit=editionOf(location.hash);if(hit&&showEdition(hit.id))hit.target.scrollIntoView({block:'start',behavior:reduced.matches?'instant':'smooth'})});
 label();
 const start=editionOf(location.hash);
 showEdition(start?.id||'originals');
 if(start)requestAnimationFrame(()=>start.target.scrollIntoView({block:'start'}));
 new MutationObserver(label).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
}
