/* Cinematic Welcome 2.0 — published configuration and local draft preview. */
(()=>{
'use strict';
const defaults=Object.freeze({enabled:true,frequency:'session',fadeDuration:0.7,phrase:'Cuando la luna recuerda la sangre, los reinos despiertan.',button:'Acceder al ecosistema',background:"/brand/web2-city-v1.webp",mobile:'',logo:"/brand/web2-logo-v1.webp",video:'',music:'',particles:true,animation:true,campaign:false,clouds:true,stars:false,sun:false,moonGlow:false});
const cloudAsset="/brand/web2-cloud-v1.webp";
const draftKey='sdl-welcome-draft-v1',seenKey='sdl-welcome-seen-v1';
function media(value,fallback=''){if(typeof value!=='string')return fallback;const v=value.trim();if(!v)return fallback;if(/^\/(?!\/)[a-zA-Z0-9/_.,%~-]+$/.test(v))return v;try{const u=new URL(v);if(u.protocol==='https:'&&!u.username&&!u.password)return u.href}catch{}return fallback}
const coverDefaults = [["Chris","Alfa de la Manada","Un juramento, una responsabilidad, un destino."],["Gabriel","Beta del Alfa","La lealtad no necesita ser demostrada con palabras."],["Ella","Protagonista","La fortaleza también nace de la esperanza."],["Varkos","La Manada","El honor permanece cuando todo cambia."],["Ethan","La Manada","Cada decisión deja una huella."],["Peter","La Manada","La hermandad se construye con lealtad."]];
function coverCopy(key, raw) {
  const fallback = coverDefaults.find(([name]) => name.toLowerCase() === key);
  if (!fallback) return null;
  return Object.fromEntries(['name', 'role', 'quote'].map((field, index) => {
    const limit = field === 'quote' ? 220 : 70;
    const value = typeof raw?.[field] === 'string' ? raw[field].trim().slice(0, limit) : '';
    return [field, value || fallback[index]];
  }));
}
function coverImage(value){return media(value)}
function normalize(raw){const r=raw&&typeof raw==='object'?raw:{};const result={...defaults};for(const k of ['enabled','particles','animation','campaign','clouds','stars','sun','moonGlow'])if(typeof r[k]==='boolean')result[k]=r[k];if(typeof r.clouds!=='boolean'&&typeof r.animation==='boolean')result.clouds=r.animation;if(['session','day','always','campaign'].includes(r.frequency))result.frequency=r.frequency;const fade=Number(r.fadeDuration);if(Number.isFinite(fade)&&fade>=0.2&&fade<=2)result.fadeDuration=fade;for(const k of ['phrase','button'])if(typeof r[k]==='string'&&r[k].trim())result[k]=r[k].trim().slice(0,k==='phrase'?220:70);for(const k of ['background','mobile','logo','video','music'])result[k]=(['background','mobile','logo'].includes(k)&&typeof r[k]==='string'&&r[k].length<=(k==='logo'?14000000:1800000)&&/^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(r[k]))?r[k]:media(r[k],defaults[k]);return result}
function readDraft(){try{return normalize(JSON.parse(localStorage.getItem(draftKey)||'null'))}catch{return normalize(null)}}
function writeDraft(value){try{const c=normalize(value);const diff=Object.fromEntries(Object.entries(c).filter(([k,v])=>v!==defaults[k]));localStorage.setItem(draftKey,JSON.stringify(diff));return true}catch{return false}}
function shouldShow(c,{path,hash,admin,preview,sessionSeen,daySeen}){if(admin||!['/','/index.html','/web2-concept.html','/web2-concept'].includes(path)||!['','#/inicio','#inicio'].includes(hash))return false;if(preview)return true;if(!c.enabled)return false;if(c.frequency==='campaign'&&!c.campaign)return false;if(c.frequency==='session'||c.frequency==='campaign')return !sessionSeen;if(c.frequency==='day')return !daySeen;return true}
async function fetchPublished(){const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),2500);try{const origin='https://huvramoqtrorcoywipvm.supabase.co';const cfg=await fetch(origin+'/functions/v1/site-config',{signal:controller.signal,cache:'no-store'}).then(r=>{if(!r.ok)throw Error('config');return r.json()});if(new URL(cfg.url).origin!==origin||typeof cfg.key!=='string')throw Error('config');const response=await fetch(origin+'/rest/v1/site_welcome_config?id=eq.1&select=config',{headers:{apikey:cfg.key,Accept:'application/json'},signal:controller.signal,cache:'no-store'});if(!response.ok)throw Error('welcome config');const rows=await response.json();return rows?.[0]?.config||null}catch{return null}finally{clearTimeout(timer)}}
let published;
function readConfig(){return published ||= fetchPublished()}
async function readPublished(){return normalize(await readConfig())}
window.SDLWelcome=Object.freeze({defaults,normalize,readDraft,writeDraft,readPublished,readConfig,coverImage,coverCopy,shouldShow,draftKey,showPreview:c=>renderWelcome(normalize(c),true,'')});
async function ready(){
 if(!document.documentElement.hasAttribute('data-sdl-welcome'))return;
 const q=new URLSearchParams(location.search),preview=q.get('welcome-preview')==='1';if(q.has('admin')||!['/','/index.html','/web2-concept.html','/web2-concept'].includes(location.pathname)||!['','#/inicio','#inicio'].includes(location.hash))return;const c=preview?readDraft():await readPublished();
 const today=new Date().toLocaleDateString('en-CA');let sessionSeen=false,daySeen=false;
 try{sessionSeen=sessionStorage.getItem(seenKey)==='1';daySeen=localStorage.getItem(seenKey+'-day')===today}catch{}
 if(window.SDLWelcomeGateExpired||!shouldShow(c,{path:location.pathname,hash:location.hash,admin:q.has('admin'),preview,sessionSeen,daySeen}))return;
 return renderWelcome(c,preview,today);
}
function renderWelcome(c,preview,today){
 const dialog=document.createElement('dialog');dialog.className='sdl-welcome';dialog.setAttribute('aria-label','Bienvenida a Sangre de Luna');if(!c.animation)dialog.classList.add('sdl-welcome-still');
 dialog.innerHTML='<picture class="sdl-welcome-bg"><source media="(max-width:600px)"><img alt=""></picture><div class="sdl-welcome-shade"></div><div class="sdl-welcome-particles" aria-hidden="true"></div><div class="sdl-welcome-content"><img class="sdl-welcome-logo" alt="Sangre de Luna"><p class="sdl-welcome-phrase"></p><button class="sdl-welcome-enter" type="button" autofocus></button><div class="sdl-welcome-options"><button type="button" class="sdl-welcome-sound" hidden>Activar música</button></div></div>';
 const $=s=>dialog.querySelector(s),bg=$('.sdl-welcome-bg img'),source=$('source');bg.src=c.background;if(c.mobile)source.srcset=c.mobile;else source.remove();$('.sdl-welcome-logo').src=c.logo;$('.sdl-welcome-phrase').textContent=c.phrase;$('.sdl-welcome-enter').textContent=c.button;
 const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(c.clouds&&!reduce&&!c.video){const layer=document.createElement('div');layer.setAttribute('aria-hidden','true');layer.className='sdl-welcome-clouds';layer.style.cssText='position:absolute;inset:0;overflow:hidden;pointer-events:none';for(let i=0;i<3;i++){const image=document.createElement('img');image.alt='';image.src=cloudAsset;image.style.cssText='position:absolute;left:0;width:85vw;max-width:none;height:auto;top:'+[-8,5,15][i]+'%;opacity:'+ [.32,.23,.19][i]+';';if(typeof image.animate==='function')image.animate([{transform:'translateX(-90vw)'},{transform:'translateX(110vw)'}],{duration:[42000,59000,48000][i],delay:[-18000,-36000,-22000][i],iterations:Infinity});layer.append(image)}dialog.insertBefore(layer,$('.sdl-welcome-shade'))}
 if(c.stars){const stars=document.createElement('div');stars.className='sdl-welcome-stars';stars.setAttribute('aria-hidden','true');for(let i=0;i<48;i++){const star=document.createElement('i');star.style.cssText='left:'+((i*37+11)%100)+'%;top:'+((i*53+7)%53)+'%;animation-delay:'+(-(i%7)*.5)+'s';stars.append(star)}dialog.insertBefore(stars,$('.sdl-welcome-shade'))}
 for(const [active,kind] of [[c.sun,'sun'],[c.moonGlow,'moon']])if(active){const layer=document.createElement('div');layer.className='sdl-welcome-light sdl-welcome-'+kind;layer.setAttribute('aria-hidden','true');dialog.insertBefore(layer,$('.sdl-welcome-shade'))}
 if(c.particles&&!reduce)for(let i=0;i<28;i++){const p=document.createElement('i');p.style.setProperty('--x',((i*37+13)%100)+'%');p.style.setProperty('--y',((i*53+7)%100)+'%');p.style.setProperty('--delay',-(i%8)*.45+'s');$('.sdl-welcome-particles').append(p)}
 if(c.video&&!reduce){const v=document.createElement('video');v.src=c.video;v.muted=true;v.autoplay=true;v.loop=true;v.playsInline=true;v.className='sdl-welcome-video';v.addEventListener('error',()=>v.remove());dialog.insertBefore(v,$('.sdl-welcome-shade'))}
 let audio=null;if(c.music){audio=new Audio(c.music);audio.volume=.35;const b=$('.sdl-welcome-sound');b.hidden=false;b.onclick=()=>{if(audio.paused){audio.play().then(()=>b.textContent='Silenciar música').catch(()=>{})}else{audio.pause();b.textContent='Activar música'}}}
 let timer,closed=false,entering=false;const prior=document.activeElement;
 function finish(){if(closed)return;closed=true;clearTimeout(timer);audio?.pause();window.removeEventListener('hashchange',finish);dialog.querySelector('video')?.pause();if(dialog.open)dialog.close();dialog.remove();document.documentElement.classList.remove('sdl-welcome-open');const main=document.querySelector('main:not([hidden])');if(prior&&prior!==document.body&&prior!==document.documentElement&&prior.isConnected&&prior.getClientRects().length&&!prior.closest('header .brand'))prior.focus?.({preventScroll:true});else if(main){if(!main.hasAttribute('tabindex'))main.setAttribute('tabindex','-1');main.focus({preventScroll:true})}}
 function enter(){
 if(entering||closed)return;entering=true;clearTimeout(timer);
 if(!c.animation||reduce){finish();return}
 dialog.style.setProperty('--sdl-exit-duration',c.fadeDuration+'s');
 $('.sdl-welcome-content').inert=true;
 dialog.classList.add('sdl-welcome-exit');
 timer=setTimeout(finish,c.fadeDuration*1000+40);
 }
 $('.sdl-welcome-enter').onclick=enter;dialog.addEventListener('cancel',e=>{e.preventDefault();finish()});window.addEventListener('hashchange',finish,{once:true});document.body.append(dialog);
 try{dialog.showModal()}catch{dialog.remove();return}
 document.documentElement.classList.add('sdl-welcome-open');if(!preview)try{sessionStorage.setItem(seenKey,'1');localStorage.setItem(seenKey+'-day',today)}catch{}
 // Entry requires an explicit action; no automatic countdown.
}
function startWelcome(){Promise.resolve().then(ready).catch(err=>console.warn('Welcome initialization:',err)).finally(()=>{document.documentElement.classList.remove('sdl-welcome-pending');window.SDLWelcomeGateDone=true;});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',startWelcome,{once:true});else startWelcome();
})();
