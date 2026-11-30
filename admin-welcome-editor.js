/* Admin Studio: draft preview and explicit superadmin publication. */
(()=>{
'use strict';
function mount(){
 const W=window.SDLWelcome,home=document.querySelector('#dashboard [data-page="home"]');
 if(!W||!home||document.getElementById('sdlWelcomeEditor'))return;
 const panel=document.createElement('section');panel.id='sdlWelcomeEditor';panel.className='sdl-welcome-editor';
 panel.innerHTML="<span class=\"ey\">DISEÑO Y APARIENCIA</span><h3>Pantalla de bienvenida</h3><p class=\"sub\">Personaliza la bienvenida. Previsualiza los cambios y pulsa Guardar para aplicarlos al sitio.</p><form><div class=\"formgrid\"><div class=\"fld span2\"><label>FONDO DE BIENVENIDA<input name=\"background\" required placeholder=\"URL o ruta de imagen\"></label><small class=\"sdl-image-guide\">Recomendado: 3840 × 2160 px · 16:9 · JPG, PNG o WebP.</small></div><div class=\"fld span2\"><label>LOGOTIPO INSTITUCIONAL · TODO EL SITIO<input name=\"logo\" required placeholder=\"URL o ruta de imagen\"></label><small class=\"sdl-image-guide\">PNG transparente recomendado · conservar proporciones originales.</small></div><fieldset class=\"fld span2 sdl-welcome-effects\"><legend>EFECTOS ESPECIALES</legend><label><input name=\"clouds\" type=\"checkbox\"> Nubes en movimiento</label><label><input name=\"stars\" type=\"checkbox\"> Estrellas</label><label><input name=\"sun\" type=\"checkbox\"> Resplandor solar</label><label><input name=\"moonGlow\" type=\"checkbox\"> Resplandor lunar</label><label><input name=\"particles\" type=\"checkbox\"> Partículas luminosas</label></fieldset><div class=\"fld span2\"><label>FRASE EN PANTALLA<textarea name=\"phrase\" maxlength=\"220\" required></textarea></label></div><div class=\"fld span2\"><label>TEXTO DEL BOTÓN<input name=\"button\" maxlength=\"70\" required></label></div></div><div class=\"toolbar\"><button type=\"submit\" class=\"btn pri\">GUARDAR</button><button type=\"button\" class=\"btn\" data-welcome-preview>PREVISUALIZAR</button></div><p role=\"status\" aria-live=\"polite\" data-welcome-status></p></form>";
 home.append(panel);const form=panel.querySelector('form'),status=panel.querySelector('[data-welcome-status]');

 // Local-only raster uploads. No requests to storage or production.
 const imageTypes=new Set(['image/jpeg','image/png','image/webp']);
 for(const [key,label,ratio] of [["background","Fondo principal",1.7777777777777777],["logo","Logotipo",null]]){
  const target=form.elements.namedItem(key),host=target.closest('.fld');host.classList.remove('span2');host.classList.add('sdl-welcome-media');host.dataset.media=key;
  const file=document.createElement('input');file.type='file';file.accept='image/jpeg,image/png,image/webp';file.setAttribute('aria-label','Seleccionar '+label+' local');
  const preview=document.createElement('img');preview.alt='Vista previa de '+label;preview.loading='lazy';preview.style.cssText='display:block;max-width:100%;max-height:160px;object-fit:contain;margin:8px 0';
  const info=document.createElement('small');info.className='sdl-image-guide';info.setAttribute('role','status');
  function refresh(){const value=target.value.trim();const safe=W.normalize({[key]:value})[key];preview.hidden=!safe;if(safe)preview.src=safe;else preview.removeAttribute('src')}
  const controls=document.createElement('div');controls.className='sdl-welcome-media-controls';while(host.firstChild)controls.append(host.firstChild);controls.append(file,info);host.append(preview,controls);
  target.addEventListener('input',refresh);target.addEventListener('sdl-refresh',refresh);
  file.addEventListener('change',async()=>{
   const f=file.files?.[0];if(!f)return;file.disabled=true;
   try{
    if(!imageTypes.has(f.type)||f.size>20*1024*1024)throw Error('Selecciona JPG, PNG o WebP de hasta 20 MB.');
    const bitmap=await createImageBitmap(f);const width=bitmap.width,height=bitmap.height;
    if(key==='logo'){bitmap.close();if(f.size>10*1024*1024)throw Error('El logotipo original debe pesar hasta 10 MB.');const data=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(Error('No se pudo leer la imagen.'));reader.readAsDataURL(f)});if(!W.normalize({logo:data}).logo.startsWith('data:image/'))throw Error('Logotipo no válido.');target.value=data;refresh();info.textContent=width+' × '+height+' px · archivo original sin redimensionar. Pulsa Guardar para aplicar la imagen al sitio.';return}

    let scale=Math.min(1,1920/Math.max(width,height));const canvas=document.createElement('canvas');
    canvas.width=Math.max(1,Math.round(width*scale));canvas.height=Math.max(1,Math.round(height*scale));const ctx=canvas.getContext('2d');if(!ctx){bitmap.close();throw Error('No se pudo procesar la imagen.')}
    ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);bitmap.close();
    let data=canvas.toDataURL('image/webp',.86);
    while(data.length>1400000&&canvas.width>320&&canvas.height>320){const smaller=document.createElement('canvas');smaller.width=Math.round(canvas.width*.8);smaller.height=Math.round(canvas.height*.8);smaller.getContext('2d').drawImage(canvas,0,0,smaller.width,smaller.height);canvas.width=smaller.width;canvas.height=smaller.height;ctx.drawImage(smaller,0,0);data=canvas.toDataURL('image/webp',.82)}
    if(data.length>1400000||!W.normalize({[key]:data})[key].startsWith('data:image/'))throw Error('Imagen demasiado grande.');
    target.value=data;refresh();info.textContent=width+' × '+height+' px · copia de revisión '+canvas.width+' × '+canvas.height+' px. '+(ratio&&Math.abs(width/height/ratio-1)>.12?'La proporción puede requerir recorte. ':'')+'Pulsa Guardar para aplicar la imagen al sitio.';
   }catch(e){info.textContent=e.message||'No se pudo leer el archivo.'}finally{file.disabled=false;file.value=''}
  });
  refresh();
 }

 const fill=c=>Object.entries(c).forEach(([k,v])=>{const el=form.elements.namedItem(k);if(!el)return;if(el.type==='checkbox')el.checked=v;else {el.value=v;el.dispatchEvent(new Event('sdl-refresh'))}});

 let base=W.normalize(null),loaded=false,busy=false,sessionGeneration=0;
 const saveButton=form.querySelector('[type="submit"]'),previewButton=form.querySelector('[data-welcome-preview]');
 const admin=()=>window.SDLReleaseAdmin;
 function enabled(){const allowed=!!admin()?.allowed();panel.hidden=!allowed;for(const e of form.elements)e.disabled=!loaded||busy||!allowed}
 function collect(){const raw={...base};for(const el of form.elements){if(el.name)raw[el.name]=el.type==='checkbox'?el.checked:el.value}const c=W.normalize(raw);if(c.background!==base.background){c.mobile='';c.video=''}return c}
 function message(title,text){const d=document.createElement('dialog');d.className='sdl-editor-message';const h=document.createElement('h3');h.textContent=title;const p=document.createElement('p');p.textContent=text;const b=document.createElement('button');b.type='button';b.className='btn pri';b.textContent='Aceptar';b.onclick=()=>d.close();d.append(h,p,b);d.addEventListener('close',()=>d.remove(),{once:true});document.body.append(d);d.showModal()}
 async function load(){if(busy||loaded||!admin()?.allowed())return;busy=true;const generation=++sessionGeneration;enabled();status.textContent='Cargando configuración publicada…';try{const data=await admin().readWelcome();if(generation!==sessionGeneration||!admin()?.allowed())return;base=W.normalize(data?.config);fill(base);loaded=true;status.textContent='Configuración actual cargada.'}catch(e){status.textContent='No se pudo cargar la configuración. Vuelve a ingresar al Admin para reintentar.'}finally{busy=false;enabled()}}
 form.addEventListener('submit',async e=>{e.preventDefault();if(busy||!loaded||!admin()?.allowed()||!form.reportValidity())return;busy=true;enabled();status.textContent='Guardando configuración…';try{const saved=await admin().publishWelcome(collect());base=W.normalize(saved.config);fill(base);W.writeDraft(base);const stamp=String(Date.now());try{localStorage.setItem("sdl-brand-version",stamp)}catch{}window.SDLBrand?.refresh(stamp);delete form.dataset.unsaved;status.textContent='Configuración guardada.';message('Bienvenida actualizada','Los cambios se guardaron correctamente y están disponibles para los visitantes.')}catch(e){status.textContent=e.message||'No se pudo guardar.';message('No se pudo guardar',status.textContent)}finally{busy=false;enabled()}});
 previewButton.onclick=()=>{if(!loaded||!admin()?.allowed()||!form.reportValidity())return;if(!document.querySelector('link[href*="cinematic-welcome.css"]')){const css=document.createElement('link');css.rel='stylesheet';css.href='/cinematic-welcome.css?v=welcome-editor-20261129';css.onload=()=>W.showPreview(collect());document.head.append(css)}else W.showPreview(collect())};
 const dashboard=document.getElementById('dashboard');function sync(){if(!admin()?.allowed()||dashboard.classList.contains('hidden')){if(loaded){loaded=false;sessionGeneration++}panel.hidden=true;return}enabled();load()}
 new MutationObserver(sync).observe(dashboard,{attributes:true,attributeFilter:['class']});document.getElementById('adminNav')?.addEventListener('sdl:admin-permissions',sync);fill(base);enabled();sync();

}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();
