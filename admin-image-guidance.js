/* Admin Studio — image upload guidance. Recommendations, not new upload restrictions. */
(()=>{
'use strict';
const ratios={'16:9':[1920,1080],'1:1':[1080,1080],'9:16':[1080,1920]};
const fields={
 epCoverFile:{size:[1920,1080],ratio:'16:9',note:'Portada de episodio. JPG, PNG o WebP; máximo 15 MB en el almacenamiento de galería.'},
 chFile:{size:[1200,1800],ratio:'2:3',note:'Retrato de personaje. Mantén rostro y detalles importantes en el centro.'},
 gaFile:{format:'gaFormat',note:'Arte de galería. Selecciona primero el formato.'},
 popFile:{format:'popFormat',note:'Promoción. Mantén texto y logotipos dentro del margen seguro.'},
 episodeFeatureFile:{size:[1920,960],ratio:'2:1',note:'Imagen de la tarjeta del último episodio en Inicio.'},
 episodePageHeaderFile:{size:[2560,630],ratio:'≈ 4:1',note:'Fondo superior; puede recortarse en móviles.'},
 sdlBookFile:{size:[1600,2400],ratio:'2:3',note:'Portada vertical del libro; no es una plantilla de impresión.'},
 fanNewsletterFile:{size:[1080,1350],ratio:'4:5',note:'Imagen de newsletter. Texto legible en móvil; conserva margen seguro.'},
 faEmblemFile:{size:[1080,1080],ratio:'1:1',note:'Emblema de facción. PNG transparente recomendado.'},
 fcImageFile:{size:[1920,1080],ratio:'16:9',note:'Imagen de publicación del Fan Club; conserva el contenido dentro de la zona segura.'},
 fcContentFile:{size:[1920,1080],ratio:'16:9',note:'Si el recurso es una imagen, usa esta proporción como referencia; los demás archivos conservan su formato.'},
 s360TCover:{size:[1920,1080],ratio:'16:9',note:'Portada de territorio.'},
 s360SPano:{size:[4096,2048],ratio:'2:1',note:'Panorama equirectangular de 360°. Evita bordes y textos sobre la unión.'}
};
function spec(input){if(input.closest('#sdlCoverCarousel'))return {size:[1200,1500],ratio:'4:5',note:'Retrato vertical de portada. JPG, PNG o WebP; máximo 10 MB. Conserva la proporción original.'};const c=fields[input.id];if(c){if(!c.format)return c;const r=document.getElementById(c.format)?.value||'16:9';return {...c,size:ratios[r]||ratios['16:9'],ratio:ratios[r]?r:'16:9'}}const hint=(input.id+' '+(input.name||'')+' '+(input.closest('.fld')?.querySelector('label')?.textContent||'')).toLowerCase();if(/logo|emblem|escudo|avatar|icono/.test(hint))return {size:[1080,1080],ratio:'1:1',note:'Referencia para emblema o icono. Conserva proporción original y transparencia.'};if(/portrait|retrato|personaje/.test(hint))return {size:[1200,1800],ratio:'2:3',note:'Referencia para retratos.'};if(/panoram|360/.test(hint))return {size:[4096,2048],ratio:'2:1',note:'Referencia para panorama equirectangular.'};return {size:[1920,1080],ratio:'16:9',note:'Referencia general para imágenes. Si este campo admite otros formatos, conserva su proporción original.'}}
let counter=0;
const selections=new WeakMap();
const pending=new WeakMap();
function updateSelection(input,tip){
 const c=spec(input),value=selections.get(input);
 if(!value){tip.textContent='';return}
 if(value.error){tip.textContent=value.error;return}
 const ratio=value.width/value.height,expected=c?.size?.[0]/c?.size?.[1];
 const warnings=[];
 if(expected&&Math.abs(ratio/expected-1)>.12)warnings.push('La proporción difiere de la recomendada; revisa el recorte.');
 if(c?.size&&(value.width<c.size[0]*.75||value.height<c.size[1]*.75))warnings.push('Resolución inferior a la recomendada; puede perder nitidez.');
 tip.textContent='Imagen seleccionada: '+value.width+' × '+value.height+' px · '+(value.bytes/1048576).toFixed(2)+' MB. '+(warnings.join(' ')||'Proporción y resolución sin advertencias.');
}
async function inspect(input,tip){
 const token={};pending.set(input,token);
 const file=input.files?.[0];selections.delete(input);tip.textContent='';
 if(!file)return;if(file.type&&!file.type.startsWith('image/')){tip.textContent='Archivo no gráfico: no se aplica la recomendación de dimensiones.';return}
 tip.textContent='Comprobando dimensiones…';
 let url;
 try{
  url=URL.createObjectURL(file);
  const img=new Image();
  await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=reject;img.src=url});
  if(pending.get(input)!==token)return;
  if(!img.naturalWidth||!img.naturalHeight)throw Error('Imagen inválida');
  selections.set(input,{width:img.naturalWidth,height:img.naturalHeight,bytes:file.size});
 }catch{if(pending.get(input)===token)selections.set(input,{error:'No se pudieron leer las dimensiones. Comprueba el formato del archivo.'})}
 finally{if(url)URL.revokeObjectURL(url)}
 if(pending.get(input)===token)updateSelection(input,tip);
}

function mount(){
 document.querySelectorAll('input[type="file"][accept*="image"]').forEach(input=>{
  if(input.closest('#sdlWelcomeEditor'))return; // Welcome has its own upload guidance and preview.
  if(!input.closest('#adminApp'))return;const c=spec(input);let tip=input.nextElementSibling;
  if(!tip?.classList.contains('sdl-image-guide')){
    tip=document.createElement('div');tip.className='sdl-image-guide';tip.id='sdl-image-guide-'+(++counter);
    input.after(tip);input.setAttribute('aria-describedby',[input.getAttribute('aria-describedby'),tip.id].filter(Boolean).join(' '));
  }
  const text=c?'Tamaño recomendado: '+c.size.join(' × ')+' px · '+c.ratio+'. '+c.note:'Tamaño pendiente de definir para este espacio. Verifica su proporción antes de publicar.';
  if(tip.textContent!==text)tip.textContent=text;
  if(!c)return;
  let detail=tip.nextElementSibling;
  if(!detail?.classList.contains('sdl-image-selection')){
    detail=document.createElement('small');detail.className='sdl-image-selection';detail.id=tip.id+'-selection';detail.setAttribute('role','status');detail.style.display='block';tip.after(detail);
    input.setAttribute('aria-describedby',[input.getAttribute('aria-describedby'),detail.id].filter(Boolean).join(' '));
    input.addEventListener('change',()=>inspect(input,detail));
  }
  if(!pending.has(input)||selections.has(input))updateSelection(input,detail);
 });
}
function ready(){mount();document.addEventListener('change',e=>{if(['gaFormat','popFormat'].includes(e.target.id))mount()});let queued=false;new MutationObserver(records=>{if(queued||!records.some(r=>Array.from(r.addedNodes).some(n=>n.nodeType===1&&!n.classList.contains('sdl-image-guide'))))return;queued=true;requestAnimationFrame(()=>{queued=false;mount()})}).observe(document.body,{childList:true,subtree:true})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready,{once:true});else ready();
})();
