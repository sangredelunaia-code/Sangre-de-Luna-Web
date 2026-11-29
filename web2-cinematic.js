// V0.15.8 — mount theme selector on original member and challenges headers, including dynamic replacements.
(function init(document,window,localStorage,MutationObserver){
 const root=document.documentElement,allowed=['gold','silver','royal'],key='sdl-web2-edition-v1';
 const normalize=v=>allowed.includes(v)?v:'gold';
 let theme='gold';try{theme=normalize(localStorage.getItem(key))}catch{}
 function apply(v,persist){theme=normalize(v);root.dataset.edition=theme;document.querySelectorAll('.sdl-theme-slot .sdl-editions select').forEach(s=>s.value=theme);if(persist)try{localStorage.setItem(key,theme)}catch{}}
 apply(theme,false);
 
 const localRoutes=Object.freeze({'/':'/','/index':'/','/index.html':'/','/episodios':'/episodios','/personajes':'/personajes','/historias':'/historias','/musica':'/musica','/galeria':'/galeria','/universo':'/universo.html','/universo.html':'/universo.html','/saga':'/saga.html','/saga.html':'/saga.html','/libro.html':'/libro.html','/tienda':'/tienda.html','/tienda.html':'/tienda.html','/mapa':'/mapa','/mapa.html':'/mapa','/tour':'/tour','/tour.html':'/tour','/viaje':'/viaje','/viaje.html':'/viaje','/mi-viaje':'/viaje','/fanclub':'/fanclub','/fanclub.html':'/fanclub','/la-manada':'/la-manada','/la-manada/credencial':'/la-manada/credencial','/la-manada/desafios':'/la-manada/desafios','/la-manada/facciones':'/la-manada/facciones','/la-manada/contenidos':'/la-manada/contenidos','/desafios':'/desafios','/jugar':'/jugar','/juego':'/juego'});
 function localDestination(raw){
  const match=/^https:\/\/(?:www\.)?sangredeluna\.com(?=\/|\?|#|$)([^?#]*)(\?[^#]*)?(#.*)?$/i.exec(raw||'');
  if(!match)return null;
  const path=match[1]||'/',search=match[2]||'',hash=match[3]||'';
  if(!Object.hasOwn(localRoutes,path)||/(?:^|[?&])admin(?:=|&|$)/i.test(search))return null;
  const dest=localRoutes[path];
  return dest+search+(dest==='/'&&hash==='#inicio'?'#/inicio':hash);
 }
 function normalizeLinks(){
 if(!root.dataset.sdlWeb2||!window.location.hostname.endsWith('.vercel.app'))return;
 document.querySelectorAll('a[href]').forEach(a=>{if(a.hasAttribute('download'))return;const dest=localDestination(a.getAttribute('href'));if(dest)a.setAttribute('href',dest)});
 }
 function ready(){
 function mountAll(){
 normalizeLinks();
 if(root.dataset.sdlWeb2&&root.dataset.sdlWeb2!=='admin')document.querySelectorAll('.brand img,.intro-logo,footer img').forEach(img=>{const source=img.getAttribute('src')||'';if(img.dataset.sdlBrand||!/(?:^|\/)logo-oficial\.png(?:[?#]|$)/i.test(source)||/emblema|facción/i.test(img.alt||''))return;img.dataset.sdlBrand='official';img.addEventListener('error',()=>{if(img.getAttribute('src')==='/brand/web2-logo-v1.webp')img.setAttribute('src',source)},{once:true});img.setAttribute('src','/brand/web2-logo-v1.webp')});
 if(root.dataset.sdlWeb2){
 const header=document.querySelector('header.top,header.topbar')||(root.dataset.sdlWeb2==='game'?document.querySelector('#menu .actions,.top'):null);
 if(header&&!header.querySelector('.sdl-theme-slot')){
 const host=header.querySelector('.top-actions,.head-actions')||header;
 const slot=document.createElement('div');slot.className='sdl-theme-slot sdl-member-theme-slot';host.append(slot);
 }}
 document.querySelectorAll('.sdl-theme-slot').forEach(mount=>{
 if(mount.querySelector('.sdl-editions'))return;
 const label=document.createElement('label');label.className='sdl-editions';
 const caption=document.createElement('span');caption.textContent='Apariencia';
 const select=document.createElement('select');select.setAttribute('aria-label','Apariencia del sitio');
 [['gold','Cinematic Gold'],['silver','Silver Moon'],['royal','Lunar Royal']].forEach(([value,title])=>{const o=document.createElement('option');o.value=value;o.textContent=title;select.append(o)});
 select.value=theme;select.addEventListener('change',()=>{if(allowed.includes(select.value))apply(select.value,true)});
 label.append(caption,select);mount.append(label);
 })}
 mountAll();
 new MutationObserver(records=>{if(records.some(r=>Array.from(r.addedNodes).some(n=>n.nodeType===1&&(n.matches('.sdl-theme-slot,header.top,header.topbar,.top-actions,.head-actions,a[href],.brand,.intro-logo,footer img')||n.querySelector('.sdl-theme-slot,header.top,header.topbar,.top-actions,.head-actions,a[href],.brand,.intro-logo,footer img')))))mountAll()}).observe(document.body,{childList:true,subtree:true});
 document.addEventListener('click',()=>normalizeLinks(),true);
 }
 window.addEventListener('storage',e=>{if(e.key===key||e.key===null)apply(e.key===null?null:e.newValue,false)});
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready,{once:true});else ready();
})(document,window,(()=>{try{return window.localStorage}catch{return null}})(),MutationObserver);
