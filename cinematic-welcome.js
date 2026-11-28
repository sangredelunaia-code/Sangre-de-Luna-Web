/* Cinematic Welcome 2.0 — shared configuration and runtime. No production writes. */
(()=>{
'use strict';
const defaults=Object.freeze({enabled:true,frequency:'session',duration:4,autoEnter:false,gateEnabled:true,gateDuration:4,gateVideo:'',gateMobileVideo:'',gateSound:'',phrase:'Cuando la luna recuerda la sangre, los reinos despiertan.',button:'Ingresar al ecosistema',background:'/assets/hero.webp',mobile:'',logo:'/assets/logo-oficial.png',video:'',music:'',particles:true,animation:true,skip:true,campaign:false});
const draftKey='sdl-welcome-draft-v1',seenKey='sdl-welcome-seen-v1';
function media(value,fallback=''){if(typeof value!=='string')return fallback;const v=value.trim();if(!v)return fallback;if(/^\/(?!\/)[a-zA-Z0-9/_.,%~-]+$/.test(v))return v;try{const u=new URL(v);if(u.protocol==='https:'&&!u.username&&!u.password)return u.href}catch{}return fallback}
function normalize(raw){const r=raw&&typeof raw==='object'?raw:{};const result={...defaults};for(const k of ['enabled','autoEnter','gateEnabled','particles','animation','skip','campaign'])if(typeof r[k]==='boolean')result[k]=r[k];if(['session','day','always','campaign'].includes(r.frequency))result.frequency=r.frequency;const seconds=Number(r.duration);if(Number.isFinite(seconds)&&seconds>=3&&seconds<=15)result.duration=seconds;const gateSeconds=Number(r.gateDuration);if(Number.isFinite(gateSeconds)&&gateSeconds>=2&&gateSeconds<=8)result.gateDuration=gateSeconds;for(const k of ['phrase','button'])if(typeof r[k]==='string'&&r[k].trim())result[k]=r[k].trim().slice(0,k==='phrase'?220:70);for(const k of ['background','mobile','logo','video','music','gateVideo','gateMobileVideo','gateSound'])result[k]=media(r[k],defaults[k]);return result}
function readDraft(){try{return normalize(JSON.parse(localStorage.getItem(draftKey)||'null'))}catch{return normalize(null)}}
function writeDraft(value){try{localStorage.setItem(draftKey,JSON.stringify(normalize(value)));return true}catch{return false}}
function shouldShow(c,{path,hash,admin,preview,sessionSeen,daySeen}){if(admin||!['/','/index.html','/web2-concept.html','/web2-concept'].includes(path)||!['','#/inicio','#inicio'].includes(hash))return false;if(preview)return true;if(!c.enabled)return false;if(c.frequency==='campaign'&&!c.campaign)return false;if(c.frequency==='session'||c.frequency==='campaign')return !sessionSeen;if(c.frequency==='day')return !daySeen;return true}
window.SDLWelcome=Object.freeze({defaults,normalize,readDraft,writeDraft,shouldShow,draftKey});
function ready(){
 if(!document.documentElement.hasAttribute('data-sdl-welcome'))return;
 const q=new URLSearchParams(location.search),preview=q.get('welcome-preview')==='1'&&location.hostname.endsWith('.vercel.app'),c=preview?readDraft():normalize(null);
 const today=new Date().toLocaleDateString('en-CA');let sessionSeen=false,daySeen=false;
 try{sessionSeen=sessionStorage.getItem(seenKey)==='1';daySeen=localStorage.getItem(seenKey+'-day')===today}catch{}
 if(!shouldShow(c,{path:location.pathname,hash:location.hash,admin:q.has('admin'),preview,sessionSeen,daySeen}))return;
 const dialog=document.createElement('dialog');dialog.className='sdl-welcome';dialog.setAttribute('aria-label','Bienvenida a Sangre de Luna');if(!c.animation)dialog.classList.add('sdl-welcome-still');
 dialog.innerHTML='<picture class="sdl-welcome-bg"><source media="(max-width:600px)"><img alt=""></picture><div class="sdl-welcome-shade"></div><div class="sdl-welcome-particles" aria-hidden="true"></div><div class="sdl-welcome-content"><img class="sdl-welcome-logo" alt="Sangre de Luna"><p class="sdl-welcome-phrase"></p><button class="sdl-welcome-enter" type="button" autofocus></button><div class="sdl-welcome-options"><button type="button" class="sdl-welcome-skip">Omitir introducción</button><button type="button" class="sdl-welcome-sound" hidden>Activar música</button></div><div class="sdl-welcome-progress" aria-hidden="true"><i></i></div></div>';
 const $=s=>dialog.querySelector(s),bg=$('.sdl-welcome-bg img'),source=$('source');bg.src=c.background;if(c.mobile)source.srcset=c.mobile;else source.remove();$('.sdl-welcome-logo').src=c.logo;$('.sdl-welcome-phrase').textContent=c.phrase;$('.sdl-welcome-enter').textContent=c.button;$('.sdl-welcome-skip').hidden=!c.skip;
 dialog.style.setProperty('--sdl-welcome-duration',c.duration+'s');
 const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(c.particles&&!reduce)for(let i=0;i<28;i++){const p=document.createElement('i');p.style.setProperty('--x',((i*37+13)%100)+'%');p.style.setProperty('--y',((i*53+7)%100)+'%');p.style.setProperty('--delay',-(i%8)*.45+'s');$('.sdl-welcome-particles').append(p)}
 if(c.video&&!reduce){const v=document.createElement('video');v.src=c.video;v.muted=true;v.autoplay=true;v.loop=true;v.playsInline=true;v.className='sdl-welcome-video';v.addEventListener('error',()=>v.remove());dialog.insertBefore(v,$('.sdl-welcome-shade'))}
 let audio=null;if(c.music){audio=new Audio(c.music);audio.volume=.35;const b=$('.sdl-welcome-sound');b.hidden=false;b.onclick=()=>{if(audio.paused){audio.play().then(()=>b.textContent='Silenciar música').catch(()=>{})}else{audio.pause();b.textContent='Activar música'}}}
 let timer,closed=false,entering=false,gateAudio=null,gateVideo=null;const prior=document.activeElement;
 function finish(){if(closed)return;closed=true;clearTimeout(timer);audio?.pause();gateAudio?.pause();gateVideo?.pause();window.removeEventListener('hashchange',finish);dialog.querySelector('video')?.pause();if(dialog.open)dialog.close();dialog.remove();document.documentElement.classList.remove('sdl-welcome-open');if(prior&&prior!==document.body)prior.focus?.({preventScroll:true});else document.querySelector('header a')?.focus?.({preventScroll:true})}
 function enter(){
 if(entering||closed)return;entering=true;clearTimeout(timer);
 if(!c.gateEnabled||!c.animation||reduce){finish();return}
 const url=(matchMedia('(max-width:600px)').matches&&c.gateMobileVideo)||c.gateVideo;
 const stage=document.createElement('div');stage.className='sdl-film-stage';stage.setAttribute('aria-hidden','true');
 dialog.append(stage);dialog.classList.add('sdl-film-entering');$('.sdl-welcome-content').inert=true;
 const soundAllowed=!!audio&&!audio.paused;audio?.pause();
 function fallback(){if(closed)return;clearTimeout(timer);gateVideo?.pause();gateVideo?.remove();gateAudio?.pause();stage.classList.add('sdl-film-fallback');timer=setTimeout(finish,850)}
 if(!url){fallback();return}
 gateVideo=document.createElement('video');gateVideo.className='sdl-entry-film';gateVideo.playsInline=true;gateVideo.muted=!soundAllowed||!!c.gateSound;gateVideo.preload='auto';gateVideo.src=url;stage.append(gateVideo);
 gateVideo.addEventListener('playing',()=>{if(closed)return;stage.classList.add('sdl-film-playing');if(soundAllowed&&c.gateSound){gateAudio=new Audio(c.gateSound);gateAudio.volume=.55;gateAudio.play().catch(()=>{})}},{once:true});
 gateVideo.addEventListener('ended',()=>{if(closed)return;clearTimeout(timer);stage.classList.add('sdl-film-out');timer=setTimeout(finish,350)},{once:true});
 gateVideo.addEventListener('error',fallback,{once:true});
 timer=setTimeout(fallback,c.gateDuration*1000+2000);
 gateVideo.play().catch(fallback);
 }
 $('.sdl-welcome-enter').onclick=enter;$('.sdl-welcome-skip').onclick=finish;dialog.addEventListener('cancel',e=>{e.preventDefault();finish()});window.addEventListener('hashchange',finish,{once:true});document.body.append(dialog);
 try{dialog.showModal()}catch{dialog.remove();return}
 document.documentElement.classList.add('sdl-welcome-open');if(!preview)try{sessionStorage.setItem(seenKey,'1');localStorage.setItem(seenKey+'-day',today)}catch{}
 // Explicit private review stays open until the reviewer chooses to enter.
 if(preview||!c.autoEnter){dialog.querySelector('.sdl-welcome-progress').hidden=true;}else timer=setTimeout(enter,c.duration*1000);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready,{once:true});else ready();
})();
