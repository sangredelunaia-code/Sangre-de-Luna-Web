/* Admin Studio: welcome editor, local draft only; no database writes. */
(()=>{
'use strict';
function mount(){
 const W=window.SDLWelcome,home=document.querySelector('#dashboard [data-page="home"]');
 if(!W||!home||document.getElementById('sdlWelcomeEditor'))return;
 const panel=document.createElement('section');panel.id='sdlWelcomeEditor';panel.className='sdl-welcome-editor';
 panel.innerHTML='<span class="ey">DISEÑO Y APARIENCIA</span><h3>Bienvenida cinematográfica</h3><p class="sub">Configura El despertar de la Luna. Los borradores se guardan solo en este navegador; no se publican ni reemplazan recursos oficiales.</p><form><div class="formgrid"><div class="fld"><label><input name="enabled" type="checkbox"> Activar bienvenida</label></div><div class="fld"><label>FRECUENCIA<select name="frequency"><option value="session">Una vez por sesión</option><option value="day">Una vez por día</option><option value="always">En cada entrada a la portada</option><option value="campaign">Solo en campaña activa</option></select></label></div><div class="fld"><label>DURACIÓN DEL FUNDIDO (0,2–2 segundos)<input name="fadeDuration" type="number" min="0.2" max="2" step="0.1" required></label></div><div class="fld"><label><input name="campaign" type="checkbox"> Campaña activa</label></div><div class="fld span2"><label>FRASE DE BIENVENIDA<textarea name="phrase" maxlength="220" required></textarea></label></div><div class="fld span2"><label>TEXTO DEL BOTÓN<input name="button" maxlength="70" required></label></div><div class="fld span2"><label>FONDO PRINCIPAL · URL o ruta<input name="background" required></label><small class="sdl-image-guide">3840 × 2160 px · 16:9 · JPG, PNG o WebP. Mantén la Ciudadela en la mitad derecha.</small></div><div class="fld span2"><label>FONDO MÓVIL OPCIONAL · URL o ruta<input name="mobile"></label><small class="sdl-image-guide">1080 × 1920 px · 9:16 · JPG, PNG o WebP.</small></div><div class="fld span2"><label>LOGOTIPO · URL o ruta<input name="logo" required></label><small class="sdl-image-guide">1600 px o más de ancho · proporción original · PNG transparente recomendado. Conserva el logotipo completo.</small></div><div class="fld span2"><label>VIDEO DE FONDO OPCIONAL · URL o ruta<input name="video"></label><small>1920 × 1080 o 3840 × 2160 px · 16:9 · MP4 o WebM. Reproducción sin sonido.</small></div><div class="fld span2"><label>MÚSICA OPCIONAL · URL o ruta<input name="music"></label><small>Se reproduce solo al pulsar Activar música.</small></div><div class="fld"><label><input name="particles" type="checkbox"> Partículas</label></div><div class="fld"><label><input name="animation" type="checkbox"> Animación</label></div></div><div class="toolbar"><button type="submit" class="btn pri">GUARDAR BORRADOR LOCAL</button><button type="button" class="btn" data-welcome-export>EXPORTAR CONFIGURACIÓN</button><button type="button" class="btn" data-welcome-import>IMPORTAR CONFIGURACIÓN</button><button type="button" class="btn" data-welcome-preview>PREVISUALIZAR</button><button type="button" class="btn" data-welcome-reset>RESTABLECER</button></div><p role="status" aria-live="polite" data-welcome-status></p></form>';
 home.append(panel);const form=panel.querySelector('form'),status=panel.querySelector('[data-welcome-status]');

 // Local-only raster uploads. No requests to storage or production.
 const imageTypes=new Set(['image/jpeg','image/png','image/webp']);
 for(const [key,label,ratio] of [["background","Fondo principal",1.7777777777777777],["mobile","Fondo móvil",0.5625],["logo","Logotipo",null]]){
  const target=form.elements.namedItem(key),host=target.closest('.fld');
  const file=document.createElement('input');file.type='file';file.accept='image/jpeg,image/png,image/webp';file.setAttribute('aria-label','Seleccionar '+label+' local');
  const preview=document.createElement('img');preview.alt='Vista previa de '+label;preview.loading='lazy';preview.style.cssText='display:block;max-width:100%;max-height:160px;object-fit:contain;margin:8px 0';
  const info=document.createElement('small');info.className='sdl-image-guide';info.setAttribute('role','status');
  function refresh(){const value=target.value.trim();const safe=W.normalize({[key]:value})[key];preview.hidden=!safe;if(safe)preview.src=safe;else preview.removeAttribute('src')}
  host.append(file,preview,info);
  target.addEventListener('input',refresh);target.addEventListener('sdl-refresh',refresh);
  file.addEventListener('change',async()=>{
   const f=file.files?.[0];if(!f)return;file.disabled=true;
   try{
    if(!imageTypes.has(f.type)||f.size>20*1024*1024)throw Error('Selecciona JPG, PNG o WebP de hasta 20 MB.');
    const bitmap=await createImageBitmap(f);const width=bitmap.width,height=bitmap.height;
    let scale=Math.min(1,1920/Math.max(width,height));const canvas=document.createElement('canvas');
    canvas.width=Math.max(1,Math.round(width*scale));canvas.height=Math.max(1,Math.round(height*scale));const ctx=canvas.getContext('2d');if(!ctx){bitmap.close();throw Error('No se pudo procesar la imagen.')}
    ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);bitmap.close();
    let data=canvas.toDataURL('image/webp',.86);
    while(data.length>1400000&&canvas.width>320&&canvas.height>320){const smaller=document.createElement('canvas');smaller.width=Math.round(canvas.width*.8);smaller.height=Math.round(canvas.height*.8);smaller.getContext('2d').drawImage(canvas,0,0,smaller.width,smaller.height);canvas.width=smaller.width;canvas.height=smaller.height;ctx.drawImage(smaller,0,0);data=canvas.toDataURL('image/webp',.82)}
    if(data.length>1400000||!W.normalize({[key]:data})[key].startsWith('data:image/'))throw Error('Imagen demasiado grande para borrador local.');
    target.value=data;refresh();info.textContent=width+' × '+height+' px · copia de revisión '+canvas.width+' × '+canvas.height+' px. '+(ratio&&Math.abs(width/height/ratio-1)>.12?'La proporción puede requerir recorte. ':'')+'Guarda el borrador para conservarla en este navegador.';
   }catch(e){info.textContent=e.message||'No se pudo leer el archivo.'}finally{file.disabled=false;file.value=''}
  });
  refresh();
 }

 const fill=c=>Object.entries(c).forEach(([k,v])=>{const el=form.elements.namedItem(k);if(!el)return;if(el.type==='checkbox')el.checked=v;else {el.value=v;el.dispatchEvent(new Event('sdl-refresh'))}});
 function collect(){const raw={};for(const el of form.elements){if(el.name)raw[el.name]=el.type==='checkbox'?el.checked:el.value}return W.normalize(raw)}
 function save(){if(!form.reportValidity())return false;const c=collect();if(!W.writeDraft(c)){status.textContent='No se pudo guardar el borrador en este navegador.';return false}fill(c);delete form.dataset.unsaved;form.dispatchEvent(new Event('reset',{bubbles:true}));status.textContent='Borrador guardado localmente. No se ha publicado ningún cambio.';return true}
 form.addEventListener('submit',e=>{e.preventDefault();save()});
 panel.querySelector('[data-welcome-preview]').onclick=()=>{if(save())window.open('/?welcome-preview=1','_blank','noopener,noreferrer')};
 panel.querySelector('[data-welcome-reset]').onclick=()=>{fill(W.defaults);status.textContent='Valores originales restaurados en el formulario. Guarda el borrador para conservarlos.'};
 const importer=document.createElement('input');importer.type='file';importer.accept='application/json,.json';importer.hidden=true;panel.append(importer);panel.querySelector('[data-welcome-import]').onclick=()=>importer.click();importer.onchange=async()=>{try{const f=importer.files?.[0];if(!f)return;if(f.size>6*1024*1024)throw Error('Archivo demasiado grande');const data=JSON.parse(await f.text());if(data?.schema!=='sdl-welcome-v1'||!data.config||typeof data.config!=='object')throw Error('Formato de configuración no reconocido');fill(W.normalize(data.config));status.textContent='Configuración importada en el formulario. Guarda el borrador para conservarla.'}catch(e){status.textContent=e.message||'No se pudo importar'}finally{importer.value=''}};panel.querySelector('[data-welcome-export]').onclick=()=>{if(!form.reportValidity())return;const blob=new Blob([JSON.stringify({schema:'sdl-welcome-v1',config:collect()},null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='sangre-de-luna-bienvenida.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);status.textContent='Configuración exportada. No se ha publicado.'};fill(W.readDraft());
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();
