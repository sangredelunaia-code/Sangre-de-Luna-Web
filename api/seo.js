const SITE='https://sangredeluna.com';
const PRIVATE_PREVIEW=process.env.VERCEL_ENV!=='production';
// This release branch serves WEB2 in both environments. Preview privacy is separate.
const WEB2_ACTIVE=true;
const SOURCE_REF=process.env.VERCEL_GIT_COMMIT_SHA||'';
const RAW=`https://raw.githubusercontent.com/sangredelunaia-code/Sangre-de-Luna-Web/${SOURCE_REF}`;
const FALLBACK=`https://cdn.jsdelivr.net/gh/sangredelunaia-code/Sangre-de-Luna-Web@${SOURCE_REF}`;
const CDN='https://cdn.jsdelivr.net/gh/sangredelunaia-code/Sangre-de-Luna-Web@main';
const LYKOS_VIEWPORT_FIT='https://cdn.jsdelivr.net/gh/sangredelunaia-code/Sangre-de-Luna-Web@main/lykos-viewport-fit.js?v=20260930-9';
const ADMIN_LOADER='/desafios-admin.js?v=web2-admin-20261129';
const GUARDIAN='https://cdn.jsdelivr.net/gh/sangredelunaia-code/Sangre-de-Luna-Web@main/guardian-wolf.js?v=20260930-5';
const LYKOS_UI='https://cdn.jsdelivr.net/gh/sangredelunaia-code/Sangre-de-Luna-Web@main/lykos-ui-v6.js?v=20260930-1';
const LYKOS_ICON='https://cdn.jsdelivr.net/gh/sangredelunaia-code/Sangre-de-Luna-Web@main/lykos-icon-v9.js?v=20260930-1';
const LYKOS_POSITION='https://cdn.jsdelivr.net/gh/sangredelunaia-code/Sangre-de-Luna-Web@main/lykos-position-v10.js?v=20260930-2';
const ASSETS=`${CDN}/assets`;
const IMAGE=SITE+'/api/seo?route=brand-logo';

const pages={
  home:{file:'index.html',path:'/',title:'Sangre de Luna | Serie Épica y Mundo Interactivo',description:'Sangre de Luna es una serie cinematográfica de fantasía épica donde reinos, linajes, alianzas y secretos despiertan antiguos conflictos. Mira los episodios, lee las historias, explora mapas y tours 360° y únete a La Manada.'},
  personajes:{file:'index.html',path:'/personajes',section:'personajes',title:'Personajes de Sangre de Luna | Conoce la Manada',description:'En el mundo de Sangre de Luna, reinos, linajes y alianzas se sostienen por quienes los defienden. Conoce a los personajes de la serie y descubre sus historias dentro del universo oficial.'},
  libro:{file:'index.html',path:'/libro',title:'El libro de Sangre de Luna | El origen de la manada',description:'Conoce El origen de la manada, el primer libro de Sangre de Luna.'},
  historias:{file:'index.html',path:'/historias',section:'historias',title:'Historias de Sangre de Luna | Lee el Universo Oficial',description:'Sangre de Luna narra un mundo de linajes, alianzas, secretos y antiguos conflictos. Lee las historias oficiales y descubre cómo evoluciona la serie capítulo a capítulo.'},
  episodios:{file:'index.html',path:'/episodios',section:'episodios',title:'Sangre de Luna | Mira la Serie y sus Episodios',description:'Sangre de Luna es una serie cinematográfica de fantasía épica sobre reinos, linajes, alianzas y secretos. Mira los episodios y sigue su historia capítulo a capítulo.'},
  musica:{file:'index.html',path:'/musica',section:'musica',title:'Música de Sangre de Luna | Sonidos del Universo',description:'La música acompaña los reinos, alianzas y momentos que construyen el mundo de Sangre de Luna. Escucha las canciones y temas del universo oficial de la serie.'},
  galeria:{file:'index.html',path:'/galeria',section:'galeria',title:'Galería de Sangre de Luna | Arte del Mundo Oficial',description:'Descubre visualmente el mundo de Sangre de Luna, una serie de reinos, linajes, alianzas y secretos. Explora personajes, territorios y escenas de su universo oficial.'},
  desafios:{file:'index.html',path:'/desafios',title:'Desafíos de Sangre de Luna | Pon a Prueba tu Conocimiento',description:'Después de conocer las historias y episodios de Sangre de Luna, pon a prueba cuánto sabes del universo oficial, supera desafíos y avanza dentro de La Manada.'},
  fanclub:{file:'fanclub.html',path:'/fanclub',title:'La Manada | Fan Club Oficial de Sangre de Luna',description:'Sangre de Luna reúne reinos, linajes, alianzas y secretos en una historia que continúa creciendo. Únete a La Manada, participa en desafíos, gana insignias y vive el universo desde dentro.'},
  mapa:{file:'mapa.html',path:'/mapa',title:'Mapa de Sangre de Luna | Explora sus Territorios',description:'Los conflictos de Sangre de Luna recorren reinos, rutas antiguas y territorios conectados. Abre el mapa oficial, descubre sus lugares clave y comienza a explorar su mundo.'},
  tour:{file:'tour.html',path:'/tour',title:'Tour 360° de Sangre de Luna | Recorre sus Territorios',description:'Los escenarios de Sangre de Luna forman parte de un mundo de reinos, alianzas y secretos. Entra a los recorridos 360° y explora sus territorios como si estuvieras dentro de la serie.'},
  viaje:{file:'viaje.html',path:'/viaje',title:'Mi Viaje | Explora el Mundo de Sangre de Luna',description:'El mundo de Sangre de Luna se extiende entre territorios, rutas y lugares ligados a su historia. Elige tu destino, explora las experiencias interactivas y continúa tu viaje.'}
};

const pathAliases={
  '/':'home','/index':'home','/index.html':'home','/personajes':'personajes','/historias':'historias','/libro':'libro','/libro.html':'libro',
  '/episodios':'episodios','/musica':'musica','/galeria':'galeria','/desafios':'desafios',
  '/fanclub':'fanclub','/fanclub.html':'fanclub','/mapa':'mapa','/mapa.html':'mapa',
  '/tour':'tour','/tour.html':'tour','/viaje':'viaje','/viaje.html':'viaje'
};

const cache=new Map(),pendingSources=new Map();
const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

async function fetchText(url,timeout=2800){
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),timeout);
  try{
    const r=await fetch(url,{signal:controller.signal,headers:{'User-Agent':'Sangre-de-Luna-SEO/3.0'}});
    if(!r.ok)throw new Error(`source ${r.status}`);
    return await r.text();
  }finally{clearTimeout(timer)}
}

async function source(file){
  if(!/^[0-9a-f]{40}$/i.test(SOURCE_REF))throw new Error('Missing preview commit SHA');
  const ttl=/^[0-9a-f]{40}$/i.test(SOURCE_REF)?300000:30000,hit=cache.get(file);
  if(hit&&Date.now()-hit.at<ttl)return hit.html;
  if(pendingSources.has(file))return pendingSources.get(file);
  const task=(async()=>{let html;try{html=await fetchText(`${RAW}/${file}`,2800)}catch(err){console.warn('SEO exact revision CDN fallback:',file);html=await fetchText(`${FALLBACK}/${file}`,3500)}if(!/<html\b/i.test(html)||!/<\/head>/i.test(html))throw Error('Invalid HTML source');cache.set(file,{html,at:Date.now()});return html})();
  pendingSources.set(file,task);try{return await task}finally{pendingSources.delete(file)}
}

function resolveKey(req){
  const raw=req.query?.route;
  const queryKey=Array.isArray(raw)?raw[0]:raw;
  if(queryKey&&Object.hasOwn(pages,String(queryKey)))return String(queryKey);
  for(const value of [req.headers?.['x-vercel-original-url'],req.headers?.['x-original-url'],req.url]){
    if(!value)continue;
    try{
      const pathname=new URL(String(value),SITE).pathname.replace(/\/$/,'')||'/';
      if(Object.hasOwn(pathAliases,pathname))return pathAliases[pathname];
    }catch{}
  }
  return 'home';
}

function externalizeStatic(html){
  const localExperience=WEB2_ACTIVE?new Set(['tour360-manager.js','mapa-vivo-misiones.js','desafios.js','fanclub-separation.js','desafios-admin.js','brand-global.js']):new Set();
  html=html.replace(/([("'`])\/?assets\//g,`$1${ASSETS}/`);
  html=html.replace(/href=(["'])\/(?!api\/|web2-cinematic\.css(?:[?'"]))([^"']+\.css(?:\?[^"']*)?)\1/gi,(_,q,file)=>`href=${q}${WEB2_ACTIVE&&file.split('?')[0]==='desafios.css'?'/'+file:CDN+'/'+file}${q}`);
  html=html.replace(/src=(["'])\/desafios-admin\.js(?:\?[^"']*)?\1/gi,(_,q)=>`src=${q}${WEB2_ACTIVE?'/desafios-admin.js?v=web2-admin-20261129':ADMIN_LOADER}${q}`);
  html=html.replace(/src=(["'])\/ciudadela-vive\.js(?:\?[^"']*)?\1/gi,(_,q)=>'src='+q+CDN+'/ciudadela-vive.js?v=20261002'+q);
  html=html.replace(/src=(["'])\/(?!api\/|web2-cinematic\.js(?:[?'"]))([^"']+\.js(?:\?[^"']*)?)\1/gi,(_,q,file)=>`src=${q}${localExperience.has(file.split('?')[0])?'/'+file:CDN+'/'+file}${q}`);
  return html;
}

function rebrandLykos(html){
  return html
    .replace(/aria-label="Cronista de la Ciudadela"/g,'aria-label="Lykos, Guardián de la Ciudadela"')
    .replace(/<b>Cronista de la Ciudadela<\/b><span><i><\/i> Guía del archivo oficial<\/span>/g,'<b>LYKOS</b><span><i></i> Guardián de la Ciudadela</span>')
    .replace(/Abrir al Cronista de la Ciudadela/g,'Abrir a Lykos, Guardián de la Ciudadela')
    .replace(/Pregunta para el Cronista/g,'Pregunta para Lykos')
    .replace("const cronistaGreeting='Bienvenido a la Ciudadela. Soy el Cronista de la Manada. Si es tu primera visita, puedo acompañarte paso a paso; si ya conoces estas tierras, dime qué deseas encontrar.';","const cronistaGreeting='Bienvenido a la Ciudadela. Soy Lykos, el Guardián de la Ciudadela. Si es tu primera visita, puedo guiarte paso a paso; si ya conoces estas tierras, dime qué deseas encontrar.';")
    .replace(/La voz del Cronista ha despertado\./g,'La voz de Lykos ha despertado.')
    .replace(/El Cronista no encontró una respuesta en el archivo\./g,'Lykos no encontró una respuesta en el archivo.');
}

function injectScript(html,src,needle){
  if(html.includes(needle))return html;
  const tag=`<script src="${src}" defer></script>`;
  return /<\/body>/i.test(html)?html.replace(/<\/body>/i,`${tag}</body>`):html.replace(/<\/html>/i,`${tag}</html>`);
}

function inject(html,p){
  const canonical=`${SITE}${p.path==='/'?'':p.path}`;
  const meta=`\n<meta name="description" content="${esc(p.description)}">\n<meta name="robots" content="${PRIVATE_PREVIEW?'noindex,nofollow,noarchive':'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1'}">\n<link rel="canonical" href="${canonical}">\n<meta property="og:locale" content="es_EC">\n<meta property="og:type" content="website">\n<meta property="og:site_name" content="Sangre de Luna">\n<meta property="og:title" content="${esc(p.title)}">\n<meta property="og:description" content="${esc(p.description)}">\n<meta property="og:url" content="${canonical}">\n<meta property="og:image" content="${IMAGE}">\n<meta name="twitter:card" content="summary_large_image">\n<meta name="twitter:title" content="${esc(p.title)}">\n<meta name="twitter:description" content="${esc(p.description)}">\n<meta name="twitter:image" content="${IMAGE}">`;
  const schema={'@context':'https://schema.org','@graph':[{'@type':'WebSite','@id':`${SITE}/#website`,url:`${SITE}/`,name:'Sangre de Luna',inLanguage:'es',description:pages.home.description},{'@type':'WebPage','@id':`${canonical}#webpage`,url:canonical,name:p.title,description:p.description,inLanguage:'es',isPartOf:{'@id':`${SITE}/#website`},primaryImageOfPage:{'@type':'ImageObject',url:IMAGE}},...(p.path==='/'?[{'@type':'CreativeWorkSeries','@id':`${SITE}/#series`,name:'Sangre de Luna',url:`${SITE}/`,description:pages.home.description,inLanguage:'es',image:IMAGE}]:[])]};
  const structured=`\n<script type="application/ld+json">${JSON.stringify(schema).replace(/</g,'\\u003c')}</script>\n`;
  const focus=p.section?`\n<script>addEventListener('DOMContentLoaded',()=>{const target=document.getElementById(${JSON.stringify(p.section)});if(target)setTimeout(()=>target.scrollIntoView({block:'start'}),80)},{once:true});</script>\n`:'';

  html=rebrandLykos(externalizeStatic(html))
    .replace(/<meta\s+name=["']description["'][^>]*>\s*/gi,'')
    .replace(/<meta\s+name=["']robots["'][^>]*>\s*/gi,'')
    .replace(/<link\s+rel=["']canonical["'][^>]*>\s*/gi,'')
    .replace(/<meta\s+property=["']og:[^"']+["'][^>]*>\s*/gi,'')
    .replace(/<meta\s+name=["']twitter:[^"']+["'][^>]*>\s*/gi,'')
    .replace(/<script\s+type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>\s*/gi,'');

  if(p.file==='fanclub.html'&&!html.includes('fanclub-registration-email.js')){
    html=html.replace(/<\/body>/i,`<script src="${CDN}/fanclub-registration-email.js?v=20260817" defer></script></body>`);
  }
  // Serve navigation from the deployment so route fixes are not held in CDN caches.
  html=html.replace(/<script\s+src=["'][^"']*\/experiencia-ux\.js[^"']*["']\s+defer><\/script>/gi,'');
  if(p.file!=='mapa.html')html=injectScript(html,'/experiencia-ux.js?v=20261002-tour-layout','experiencia-ux.js');
  html=injectScript(html,GUARDIAN,'guardian-wolf.js');
  html=injectScript(html,LYKOS_UI,'lykos-ui-v6.js');
  html=injectScript(html,LYKOS_ICON,'lykos-icon-v9.js');
  html=injectScript(html,LYKOS_POSITION,'lykos-position-v10.js');
  html=injectScript(html,LYKOS_VIEWPORT_FIT,'lykos-viewport-fit.js');

  if(/<title>[\s\S]*?<\/title>/i.test(html))html=html.replace(/<title>[\s\S]*?<\/title>/i,`<title>${esc(p.title)}</title>`);
  else html=html.replace(/<head([^>]*)>/i,`<head$1>\n<title>${esc(p.title)}</title>`);
  return html.replace(/<\/head>/i,`${meta}${structured}${focus}</head>`);
}

const web2Sections=Object.freeze({home:'inicio',personajes:'personajes',historias:'historias',episodios:'episodios',musica:'musica',galeria:'galeria',libro:'libro',fanclub:'manada'});
function web2Entry(html,key){
  if(!Object.hasOwn(web2Sections,key))throw new Error('Invalid WEB2 route');
  if(!html.includes('data-edition="silver"')||!html.includes('id="search-results"'))throw new Error('Missing approved WEB2 shell');
  const section=web2Sections[key];
  const manadaBootstrap=key==='fanclub'?'<script>window.SDLManadaAnchor=location.hash.startsWith("#/")?"":location.hash;document.documentElement.dataset.sdlManadaEntry="true";</script>':'';
  const bootstrap='<script>if(!location.hash.startsWith("#/"))history.replaceState(null,"",location.pathname+location.search+"#/'+section+'");</script>';
  const p=pages[key],canonical=SITE+(p.path==='/'?'':p.path),robots=PRIVATE_PREVIEW?'noindex,nofollow,noarchive':'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1';
  html=html.replace(/<meta\s+name=["'](?:description|robots|twitter:[^"']+)["'][^>]*>/gi,'').replace(/<meta\s+property=["']og:[^"']+["'][^>]*>/gi,'').replace(/<link\s+rel=["']canonical["'][^>]*>/gi,'').replace(/<title>[\s\S]*?<\/title>/i,'<title>'+esc(p.title)+'</title>');
  const meta='<meta name="description" content="'+esc(p.description)+'"><meta name="robots" content="'+robots+'"><link rel="canonical" href="'+canonical+'"><meta property="og:type" content="website"><meta property="og:locale" content="es_EC"><meta property="og:site_name" content="Sangre de Luna"><meta property="og:title" content="'+esc(p.title)+'"><meta property="og:description" content="'+esc(p.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+IMAGE+'"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="'+IMAGE+'">';
  if(key==='home'){
    const firstPaintGate="<style>html.sdl-welcome-pending{background:#080706!important;overflow:hidden}html.sdl-welcome-pending::before{content:\"\";position:fixed;inset:0;z-index:2147483647;background:#080706}html.sdl-welcome-pending body{visibility:hidden}html.sdl-welcome-pending .sdl-welcome{visibility:visible}</style><script>(()=>{const q=new URLSearchParams(location.search);if(q.has(\"admin\")||![\"/\",\"/index.html\",\"/web2-concept.html\",\"/web2-concept\"].includes(location.pathname)||![\"\",\"#/inicio\",\"#inicio\"].includes(location.hash))return;document.documentElement.classList.add(\"sdl-welcome-pending\");setTimeout(()=>{if(!window.SDLWelcomeGateDone){window.SDLWelcomeGateExpired=true;document.documentElement.classList.remove(\"sdl-welcome-pending\")}},6500)})();</script><link rel=\"preload\" as=\"image\" href=\"/brand/web2-city-v1.webp\"><link rel=\"preload\" as=\"image\" href=\"/brand/web2-logo-v1.webp\">";
    html=html.replace(/<meta\s+charset=[^>]*>/i,m=>m+firstPaintGate).replace('src="/cinematic-welcome.js"','src="/cinematic-welcome.js?v=cover-captions-v1"');
  }
  return html.replace('</head>',meta+manadaBootstrap+bootstrap+'</head>');
}

function themeChallenges(html){
 if(!/<html\b[^>]*>/i.test(html)||!/<\/head>/i.test(html))throw new Error('Invalid original challenges page');
 if(!/\bdata-sdl-web2=/.test(html))html=html.replace(/<html\b([^>]*)>/i,'<html$1 data-sdl-web2="desafios" data-edition="silver">');
 if(!html.includes('href="/web2-cinematic.css"'))html=html.replace(/<\/head>/i,'<script src="/web2-cinematic.js"></script><link rel="stylesheet" href="/web2-cinematic.css"></head>');
 return html;
}

async function brandLogo(req,res){
 const fallback='/brand/web2-logo-v1.webp';let target=fallback;
 const origin='https://huvramoqtrorcoywipvm.supabase.co',controller=new AbortController(),timer=setTimeout(()=>controller.abort(),2500);
 try{const cfg=await fetch(origin+'/functions/v1/site-config',{signal:controller.signal,cache:'no-store'}).then(r=>{if(!r.ok)throw Error('config');return r.json()});if(new URL(cfg.url).origin!==origin||typeof cfg.key!=='string')throw Error('config');const rows=await fetch(origin+'/rest/v1/site_welcome_config?id=eq.1&select=config',{headers:{apikey:cfg.key,Accept:'application/json'},signal:controller.signal,cache:'no-store'}).then(r=>{if(!r.ok)throw Error('config');return r.json()});const value=rows?.[0]?.config?.logo;if(typeof value==='string'){const u=new URL(value,SITE);const validRaster=/\.(?:png|jpe?g|webp)$/i.test(u.pathname);if(u.protocol==='https:'&&!u.username&&!u.password&&validRaster&&((u.origin===origin&&u.pathname.startsWith('/storage/v1/object/public/site-media/'))||((u.origin===SITE||u.hostname==='www.sangredeluna.com')&&/^\/(?:assets|brand)\//.test(u.pathname))))target=u.origin===SITE?u.pathname+u.search:u.href}}catch{}finally{clearTimeout(timer)}
 res.setHeader('Cache-Control','no-store, max-age=0');res.setHeader('Location',target);res.setHeader('X-Content-Type-Options','nosniff');res.statusCode=302;return res.end();
}
module.exports=async(req,res,privateManada=false)=>{
  if(!['GET','HEAD'].includes(req.method||'GET')){res.setHeader('Allow','GET, HEAD');res.setHeader('Cache-Control','no-store');res.statusCode=405;return res.end('Method not allowed')}
  if(req.query?.route==='brand-logo')return brandLogo(req,res);
  privateManada=privateManada===true;
  const key=privateManada?'fanclub':resolveKey(req);
  const p=pages[key];
  if(!p){res.statusCode=404;return res.end('Not found')}
  try{
    const adminRequest=key==='home'&&String(req.query?.admin||'')==='1';
    const manadaContent=key==='fanclub'&&req.query?.contenido==='1';
    const useWeb2=WEB2_ACTIVE&&Object.hasOwn(web2Sections,key)&&!adminRequest&&!manadaContent;
    let html=useWeb2?web2Entry(await source('web2-concept.html'),key):inject(await source(WEB2_ACTIVE&&key==='desafios'?'fanclub.html':WEB2_ACTIVE&&p.file==='index.html'?'legacy-index.html':p.file),p);
    if(WEB2_ACTIVE&&key==='desafios'&&!req.query?.admin)html=themeChallenges(html);
    if(WEB2_ACTIVE&&adminRequest){
      if(!html.includes('id="adminApp"')||!html.includes('id="loginForm"'))throw new Error('Missing original administration');
      html=html.replace(/<html\b([^>]*)>/i,'<html$1 data-sdl-web2="admin" data-edition="silver">');
      html=html.replace(/src=["']https:\/\/cdn\.jsdelivr\.net\/gh\/sangredelunaia-code\/Sangre-de-Luna-Web@[^/]+\/site-editor-controls\.js["']/i,'src="/site-editor-controls.js?v=admin-studio-20261129"');
      html=html.replace(/<meta\s+name=["']robots["'][^>]*>/gi,'<meta name="robots" content="noindex,nofollow,noarchive">');
      html=html.replace(/<\/head>/i,'<script>(function(){const u=new URL(location.href);if(u.searchParams.get("admin")!=="1"){u.searchParams.set("admin","1");history.replaceState(null,"",u.pathname+u.search+u.hash)}})()</script><script src="/web2-cinematic.js"></script><link rel="stylesheet" href="/web2-cinematic.css"><link rel="stylesheet" href="/admin-studio.css"><script src="/admin-image-guidance.js?v=episode-cover-2x1" defer></script><script src="/cinematic-welcome.js?v=cover-captions-v1" defer></script><script src="/admin-welcome-editor.js" defer></script><script src="/admin-cover-editor.js?v=cover-captions-v4" defer></script><script src="/home-card-covers.js?v=4" defer></script><script src="/tour360-manager.js?v=web2-editor-compatible-2" defer></script><script src="/admin-editor-preview.js?v=20261129" defer></script><script src="/admin-release-media.js?v=20261129" defer></script></head>');
    }
    if(!html.includes('/brand-global.js'))html=injectScript(html,'/brand-global.js?v=1','brand-global.js');
    res.setHeader('Content-Type','text/html; charset=utf-8');
    const privateResponse=PRIVATE_PREVIEW||privateManada||manadaContent||key==='fanclub'||adminRequest||!!req.query?.recovery||String(req.query?.['welcome-preview']||'')==='1';
    res.setHeader('Cache-Control',privateResponse?'private, no-store, max-age=0':'public, s-maxage=30, stale-while-revalidate=120');
    if(privateResponse)res.setHeader('Referrer-Policy','no-referrer');
    res.setHeader('Vary','Accept-Encoding');
    res.setHeader('Link',`<${SITE}${p.path==='/'?'':p.path}>; rel="canonical"`);
    res.setHeader('X-Robots-Tag',privateResponse?'noindex, nofollow, nosnippet':'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
    res.statusCode=200;
    return res.end(req.method==='HEAD'?undefined:html);
  }catch(err){
    console.error('SEO gateway:',key,err?.message||err);
    res.statusCode=502;
    res.setHeader('Content-Type','text/plain; charset=utf-8');
    res.setHeader('Cache-Control','no-store');
    return res.end('Sangre de Luna está actualizando esta ruta. Inténtalo nuevamente en unos instantes.');
  }
};