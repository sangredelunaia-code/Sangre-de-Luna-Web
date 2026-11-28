/* Admin Studio — image upload guidance. Recommendations, not new upload restrictions. */
(()=>{
'use strict';
const ratios={'16:9':[1920,1080],'1:1':[1080,1080],'9:16':[1080,1920]};
const fields={
 epCoverFile:{size:[1920,1080],ratio:'16:9',note:'Portada de episodio. JPG, PNG o WebP; máximo 20 MB según el formulario existente.'},
 chFile:{size:[1200,1800],ratio:'2:3',note:'Retrato de personaje. Mantén rostro y detalles importantes en el centro.'},
 gaFile:{format:'gaFormat',note:'Arte de galería. Selecciona primero el formato.'},
 popFile:{format:'popFormat',note:'Promoción. Mantén texto y logotipos dentro del margen seguro.'},
 episodeFeatureFile:{size:[2480,660],ratio:'3.76:1',note:'Portada panorámica de episodios.'},
 episodePageHeaderFile:{size:[2560,630],ratio:'≈ 4:1',note:'Fondo superior; puede recortarse en móviles.'},
 sdlBookFile:{size:[1600,2400],ratio:'2:3',note:'Portada vertical del libro; no es una plantilla de impresión.'},
 s360TCover:{size:[1920,1080],ratio:'16:9',note:'Portada de territorio.'},
 s360SPano:{size:[4096,2048],ratio:'2:1',note:'Panorama equirectangular de 360°. Evita bordes y textos sobre la unión.'}
};
function spec(input){const c=fields[input.id];if(c){if(!c.format)return c;const r=document.getElementById(c.format)?.value||'16:9';return {...c,size:ratios[r]||ratios['16:9'],ratio:ratios[r]?r:'16:9'}}return null}
let counter=0;
function mount(){
 document.querySelectorAll('input[type="file"][accept*="image"]').forEach(input=>{
  const c=spec(input);let tip=input.nextElementSibling;
  if(!tip?.classList.contains('sdl-image-guide')){
    tip=document.createElement('div');tip.className='sdl-image-guide';tip.id='sdl-image-guide-'+(++counter);
    input.after(tip);input.setAttribute('aria-describedby',[input.getAttribute('aria-describedby'),tip.id].filter(Boolean).join(' '));
  }
  const text=c?'Tamaño recomendado: '+c.size.join(' × ')+' px · '+c.ratio+'. '+c.note:'Tamaño pendiente de definir para este espacio. Verifica su proporción antes de publicar.';
  if(tip.textContent!==text)tip.textContent=text;
 });
}
function ready(){mount();document.addEventListener('change',e=>{if(['gaFormat','popFormat'].includes(e.target.id))mount()});let queued=false;new MutationObserver(records=>{if(queued||!records.some(r=>Array.from(r.addedNodes).some(n=>n.nodeType===1&&!n.classList.contains('sdl-image-guide'))))return;queued=true;requestAnimationFrame(()=>{queued=false;mount()})}).observe(document.body,{childList:true,subtree:true})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready,{once:true});else ready();
})();
