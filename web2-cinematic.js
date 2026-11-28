// V0.15.8 — mount theme selector on original member and challenges headers, including dynamic replacements.
(function init(document,window,localStorage,MutationObserver){
 const root=document.documentElement,allowed=['gold','silver','royal'],key='sdl-web2-edition-v1';
 const normalize=v=>allowed.includes(v)?v:'gold';
 let theme='gold';try{theme=normalize(localStorage.getItem(key))}catch{}
 function apply(v,persist){theme=normalize(v);root.dataset.edition=theme;document.querySelectorAll('.sdl-theme-slot .sdl-editions select').forEach(s=>s.value=theme);if(persist)try{localStorage.setItem(key,theme)}catch{}}
 apply(theme,false);
 function ready(){
 function mountAll(){
 if(root.dataset.sdlWeb2==='fanclub'||root.dataset.sdlWeb2==='desafios'||root.dataset.sdlWeb2==='game'){
 const header=document.querySelector('header.top')||(root.dataset.sdlWeb2==='game'?document.querySelector('#menu .actions,.top'):null);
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
 new MutationObserver(records=>{if(records.some(r=>Array.from(r.addedNodes).some(n=>n.nodeType===1&&(n.matches('.sdl-theme-slot,header.top,.top-actions,.head-actions')||n.querySelector('.sdl-theme-slot,header.top,.top-actions,.head-actions')))))mountAll()}).observe(document.body,{childList:true,subtree:true});
 }
 window.addEventListener('storage',e=>{if(e.key===key||e.key===null)apply(e.key===null?null:e.newValue,false)});
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready,{once:true});else ready();
})(document,window,(()=>{try{return window.localStorage}catch{return null}})(),MutationObserver);
