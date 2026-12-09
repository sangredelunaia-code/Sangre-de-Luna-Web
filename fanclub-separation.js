/* SANGRE DE LUNA · FAN CLUB / LA MANADA · PORTAL PRIVADO */
(()=>{
  const path=location.pathname.replace(/\/+$/,'')||'/';
  const isPrivate=path==='/la-manada'||path==='/la-manada.html'||path.startsWith('/la-manada/');
  const requested=path.startsWith('/la-manada/')?path.split('/')[2]:'';
  const valid=new Set(['','credencial','desafios','contenidos','facciones']);
  const page=valid.has(requested)?requested:'';const publicChallenges=path==='/desafios';
  const archive=isPrivate&&page==='contenidos';
  const params=new URLSearchParams(location.search);
  const embedded=params.get('contenido')==='1'&&window.parent!==window;
  const navigation=embedded?window.parent.location:location;
  const token=()=>sessionStorage.getItem('sdl_fanclub_token')||'';
  const goManada=()=>navigation.assign(archive?'/la-manada/contenidos':publicChallenges?'/la-manada/desafios':'/la-manada');
  const goAccess=(reason='')=>navigation.replace(((archive&&!embedded)?'/la-manada/contenidos':'/fanclub')+(reason?`?${reason}`:''));

  document.documentElement.classList.add(isPrivate?'sdl-manada-private':'sdl-fanclub-access');
  if(isPrivate)document.documentElement.dataset.manadaPage=page||'portal';
  if(!publicChallenges)document.documentElement.classList.add('sdl-manada-web2');

  const css=document.createElement('style');
  css.textContent=`
  .sdl-route-hidden{display:none!important}.sdl-manada-private .portal{display:none!important}.sdl-manada-private body{overflow:auto!important}
  .sdl-access-session{margin-top:18px;padding:18px;border:1px solid #315a76;border-radius:16px;background:linear-gradient(145deg,#0a1a27,#061019);text-align:center}.sdl-access-session h4{margin:4px 0 7px;font:700 1.35rem Georgia,serif;color:#e7f7ff}.sdl-access-session p{margin:0 0 14px;color:#9fb3c4}
  .sdl-private-credential{padding:58px 0;background:#030a10;border-bottom:1px solid #152a3b}.sdl-private-credential .fan-card{max-width:900px;margin:auto}
  .sdl-manada-portal{padding:50px 0 76px;background:radial-gradient(circle at 50% 0,#0b2132 0,transparent 34%),#02060a}.sdl-manada-portal-head{text-align:center;max-width:760px;margin:0 auto 30px}.sdl-manada-portal-head h2{font:700 clamp(2.3rem,6vw,4rem) Georgia,serif;margin:7px 0 10px}.sdl-manada-portal-head p{color:#9fb3c4;margin:0}
  .sdl-manada-cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}.sdl-manada-card{position:relative;min-height:330px;overflow:hidden;border:1px solid #36566e;border-radius:24px;background:#07131e;box-shadow:0 24px 70px #0008;isolation:isolate;transition:.3s}.sdl-manada-card:before{content:'';position:absolute;inset:0;background-image:var(--img);background-size:cover;background-position:center;filter:brightness(.48) saturate(.82);transform:scale(1.01);transition:.5s;z-index:-2}.sdl-manada-card:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,transparent 12%,#02070b38 45%,#02070bf2 100%),linear-gradient(110deg,#07131ea6,transparent 68%);z-index:-1}.sdl-manada-card:hover{transform:translateY(-5px);border-color:#8ed8ff;box-shadow:0 30px 85px #000b,0 0 28px #57b9f31c}.sdl-manada-card:hover:before{transform:scale(1.065);filter:brightness(.58) saturate(.94)}
  .sdl-manada-card-body{position:absolute;inset:auto 0 0;padding:27px}.sdl-manada-card .ey{color:#9adfff}.sdl-manada-card h3{font:700 clamp(1.8rem,4vw,2.55rem) Georgia,serif;margin:7px 0 8px}.sdl-manada-card p{max-width:540px;margin:0 0 17px;color:#b5c6d4}.sdl-card-go{display:inline-flex;align-items:center;gap:8px;color:#e9f8ff;font-size:.78rem;font-weight:900;letter-spacing:.08em}.sdl-card-go:after{content:'→';transition:.2s}.sdl-manada-card:hover .sdl-card-go:after{transform:translateX(5px)}
  .sdl-private-page-head{padding:38px 0 4px}.sdl-private-page-head .back{display:inline-flex;align-items:center;gap:8px;color:#9edcff;font-size:.78rem;font-weight:900;letter-spacing:.06em}.sdl-private-page-head .back:hover{color:#fff}.sdl-private-page-head h2{font:700 clamp(2.3rem,6vw,4rem) Georgia,serif;margin:12px 0 5px}.sdl-private-page-head p{max-width:680px;color:#9fb3c4;margin:0}
  html.sdl-manada-private[data-manada-page="contenidos"] .manada-hero,html.sdl-manada-private[data-manada-page="contenidos"] .sdl-private-page-head{display:none!important}
  html.sdl-manada-private[data-manada-page="contenidos"] #zona{padding-top:28px!important;min-height:auto!important;border-top:0!important}
  html.sdl-manada-private[data-manada-page="contenidos"] #zona>.w{padding-top:0!important}
  html.sdl-manada-private[data-manada-page="contenidos"] #zona .head{margin-bottom:18px!important;align-items:end}
  html.sdl-manada-private[data-manada-page="contenidos"] #zona .head h2{margin-top:4px;font-size:clamp(2.15rem,4.6vw,3.6rem)}
  html.sdl-manada-private[data-manada-page="contenidos"] #fanContent{scroll-margin-top:88px}
  html.sdl-manada-private[data-manada-page="contenidos"] .fan-content-grid{margin-top:6px}
  html.sdl-manada-private[data-manada-page="contenidos"] .fan-content{transition:transform .2s ease,border-color .2s ease,box-shadow .2s ease}
  html.sdl-manada-private[data-manada-page="contenidos"] .fan-content:hover{transform:translateY(-3px);border-color:#5f9bc3;box-shadow:0 16px 38px rgba(0,0,0,.24)}
  @media(max-width:760px){.sdl-manada-cards{grid-template-columns:1fr}.sdl-manada-card{min-height:285px}.sdl-private-credential{padding:36px 0}html.sdl-manada-private[data-manada-page="contenidos"] #zona{padding-top:20px!important}html.sdl-manada-private[data-manada-page="contenidos"] #zona .head{margin-bottom:14px!important}html.sdl-manada-private[data-manada-page="contenidos"] #zona .head h2{font-size:clamp(2rem,9vw,2.8rem)}}@media(max-width:440px){.sdl-manada-card{min-height:260px}.sdl-manada-card-body{padding:21px}}

  .sdl-manada-web2 body.locked{overflow:auto;}
  .sdl-manada-web2 :is(header.top,.sdl-common-header,#portal,.manada-hero,.sdl-private-page-head){display:none!important;}
  html.sdl-manada-private[data-manada-page="contenidos"] body.sdl-archive-guest #zona{display:none!important;}
  .sdl-manada-frame{--manada-accent:var(--sdl-accent,#d3a06a);--manada-edge:var(--sdl-edge,#d3a06a3d);display:grid;grid-template-columns:minmax(185px,208px) minmax(0,1fr);min-height:100vh;background:#0a0a0b;color:#f4ebde;font-family:system-ui,sans-serif;}
  .sdl-manada-nav{align-self:start;position:sticky;top:0;display:grid;align-content:start;gap:24px;min-height:100vh;padding:25px 16px;border-right:1px solid var(--manada-edge);background:#100f11;}
  .sdl-manada-brand{display:flex;align-items:center;gap:9px;color:#faf3e6;font-size:12px;font-weight:800;letter-spacing:.05em;line-height:1.3;}
  .sdl-manada-brand img{width:48px;height:48px;object-fit:contain;}
  .sdl-manada-nav nav{display:grid;gap:5px;}
  .sdl-manada-nav nav a{display:block;border:1px solid transparent;border-radius:8px;padding:11px 10px;font-size:13px;color:#d8ccbb;text-decoration:none;}
  .sdl-manada-nav nav a:hover,.sdl-manada-nav nav a[aria-current="page"]{border-color:var(--manada-edge);background:#d3a06a14;color:#ffe4bd;}
  .sdl-manada-stage{min-width:0;}
  .sdl-manada-head{display:grid;align-content:end;min-height:clamp(265px,38vw,460px);padding:clamp(22px,5vw,82px);border-bottom:1px solid var(--manada-edge);background:linear-gradient(90deg,#090809f2 0%,#090809a8 53%,#0908092e 100%),linear-gradient(0deg,#0a0a0b 0%,transparent 65%),var(--manada-cover) center 48%/cover;}
  .sdl-manada-head .ey{color:var(--manada-accent);font-size:11px;letter-spacing:.19em;font-weight:800;}
  .sdl-manada-head h1{font:750 clamp(2.2rem,6vw,5.1rem)/.98 system-ui,sans-serif;letter-spacing:-.055em;margin:12px 0 14px;max-width:12ch;color:var(--sdl-bright,#fff4df);}
  .sdl-manada-head p{font-size:clamp(.95rem,1.45vw,1.15rem);line-height:1.55;max-width:57ch;margin:0;color:var(--sdl-muted,#ded1bf);}
  .sdl-manada-head .toolbar{margin-top:22px;}
  .sdl-manada-head .btn{border-radius:8px;border:1px solid var(--manada-edge);background:var(--sdl-panel,#151318);color:var(--sdl-text,#f4ebde);}
  .sdl-manada-head .btn.pri{background:var(--sdl-bright,#ffe4bd);color:#100c08;}
  .sdl-manada-frame #fanMain{width:100%;min-width:0;margin:0;}
  .sdl-manada-frame #fanMain :is(#acceso,#zona){background:#0a0a0b;border:0;}
  .sdl-manada-frame #fanMain :is(#acceso,#zona)>.w{max-width:1360px;margin:0 auto;padding-inline:clamp(18px,4.5vw,72px);}
  .sdl-manada-frame #zona .head h2{color:#f4ebde;}
  .sdl-manada-frame :is(.fan-card,.fan-content,.fan-content-filter input,.fan-content-filter select){border-color:var(--manada-edge)!important;background:#151318!important;color:#f4ebde;}
  .sdl-manada-frame :is(a,button,input,select):focus-visible{outline:2px solid #f3cf95;outline-offset:3px;}
  @media(max-width:720px){
    .sdl-manada-frame{display:block;}
    .sdl-manada-nav{position:relative;min-height:auto;gap:9px;border-right:0;border-bottom:1px solid var(--manada-edge);padding:10px 15px;}
    .sdl-manada-brand img{width:36px;height:36px;}
    .sdl-manada-nav nav{display:flex;flex-wrap:wrap;gap:5px;}
    .sdl-manada-nav nav a{padding:8px 9px;}
    .sdl-manada-head{min-height:250px;background-position:center;}
  }
  `;
  if(embedded){
    document.documentElement.classList.add('sdl-manada-embedded');
    css.textContent+=`
      html.sdl-manada-embedded,html.sdl-manada-embedded body{min-height:0;height:auto;overflow:hidden!important;background:transparent!important}
      html.sdl-manada-embedded body :is(header,.sdl-common-header,#portal,footer,.sdl-ux-dock,.sdl-manada-head,.sdl-manada-brand),
      html.sdl-manada-embedded body.sdl-has-shared-header > header.sdl-common-header.top{display:none!important}
      html.sdl-manada-embedded .sdl-manada-frame{display:block;min-height:0;background:transparent}
      html.sdl-manada-embedded .sdl-manada-nav{position:static;min-height:0;padding:0;border:0;background:transparent}
      html.sdl-manada-embedded .sdl-manada-nav nav{display:flex;flex-wrap:wrap;padding:6px 0}
      html.sdl-manada-embedded:not(.sdl-manada-private) .sdl-manada-nav,
      html.sdl-manada-embedded .sdl-archive-guest .sdl-manada-nav{display:none}
      html.sdl-manada-embedded .sdl-manada-frame #fanMain :is(#acceso,#zona)>.w{width:100%;padding-inline:0}
    `;
    document.addEventListener('click',event=>{
      const link=event.target.closest?.('a[href]');
      if(!link||event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||link.target||link.hasAttribute('download'))return;
      const url=new URL(link.href,location.href);
      if(url.origin!==location.origin||!link.getAttribute('href').startsWith('/'))return;
      event.preventDefault();
      navigation.assign(url.href);
    });
  }
  document.head.appendChild(css);
  if(embedded){
    const hideChrome=()=>{
      document.querySelectorAll('header.sdl-common-header,.sdl-ux-dock').forEach(element=>{
        element.hidden=true;
        element.style.setProperty('display','none','important');
      });
    };
    hideChrome();
    new MutationObserver(hideChrome).observe(document.body,{childList:true,subtree:true});
  }

  const revealAccess=()=>{document.getElementById('portal')?.classList.add('out','hidden');document.body.classList.remove('locked');requestAnimationFrame(()=>document.getElementById('fanMemberCard')?.scrollIntoView({behavior:'smooth',block:'center'}))};

  function accessPage(){
    const main=document.getElementById('fanMain');if(!main)return;
    [...main.children].forEach(s=>{if(s.id!=='acceso'&&!s.classList.contains('manada-hero')&&!(publicChallenges&&s.id==='desafios'))s.classList.add('sdl-route-hidden')});
    document.getElementById('fanCredential')?.classList.add('sdl-route-hidden');
    const title=document.querySelector('.manada-hero h2'),copy=document.querySelector('.manada-hero .hero-copy p');
    if(title)title.innerHTML='FAN <span>CLUB</span>';if(copy)copy.textContent='Regístrate o inicia sesión para cruzar las puertas de La Manada. Tu credencial, desafíos, facciones y contenido exclusivo están dentro de una zona privada independiente.';
    const h=document.querySelector('#acceso .head h2'),p=document.querySelector('#acceso .head p');if(h)h.textContent='Ingreso y registro';if(p)p.textContent='Crea tu membresía o utiliza tus datos para entrar a La Manada.';
    if(token()){
      document.getElementById('fanLoginBox')?.classList.add('hidden');const card=document.getElementById('fanMemberCard');
      if(card&&!document.getElementById('sdlAccessSession')){const c=document.createElement('div');c.id='sdlAccessSession';c.className='sdl-access-session';c.innerHTML='<span class="ey">SESIÓN ACTIVA</span><h4>Ya perteneces a La Manada</h4><p>Tu sesión está abierta. Entra directamente a tu zona privada.</p><button class="btn pri" id="sdlEnterManada" type="button">ENTRAR A LA MANADA</button>';card.appendChild(c);c.querySelector('button')?.addEventListener('click',goManada)}
    }
  }

  function bindAccess(){
    const intercept=el=>el?.addEventListener('click',e=>{if(!token())return;e.preventDefault();e.stopImmediatePropagation();goManada()},true);
    intercept(document.getElementById('portalMember'));intercept(document.getElementById('topMember'));document.querySelectorAll('[data-go="member"]').forEach(intercept);
    const watch=()=>{let n=0;const t=setInterval(()=>{if(token()){clearInterval(t);goManada()}else if(++n>100)clearInterval(t)},100)};
    ['fanJoinForm','fanLoginForm'].forEach(id=>document.getElementById(id)?.addEventListener('submit',watch));document.getElementById('fanActivateLegacy')?.addEventListener('click',watch);
  }

  function credentialSection(main){
    const cred=document.getElementById('fanCredential');if(!cred)return null;let section=document.getElementById('mi-credencial');
    if(!section){section=document.createElement('section');section.className='sdl-private-credential';section.id='mi-credencial';section.innerHTML='<div class="w"><div class="head"><div><span class="ey">IDENTIDAD DE MIEMBRO</span><h2>Mi credencial de La Manada</h2></div><p>Tu identidad oficial dentro del Fan Club y acceso a tus logros.</p></div><section class="fan-card" id="sdlCredentialHost"></section></div>';main.appendChild(section);section.querySelector('#sdlCredentialHost')?.appendChild(cred)}
    cred.classList.remove('sdl-route-hidden');return section;
  }

  const cards=()=>`<section class="sdl-manada-portal" id="sdlManadaPortal"><div class="w"><div class="sdl-manada-portal-head"><span class="ey">TU TERRITORIO PRIVADO</span><h2>Elige tu camino dentro de La Manada</h2><p>Cada espacio tiene su propia página. Accede a tu credencial, acepta desafíos, descubre contenido exclusivo o explora las facciones.</p></div><div class="sdl-manada-cards">
  <a class="sdl-manada-card" href="/la-manada/credencial" data-manada-cover="manada-credencial" style="--img:url('/assets/credencial-diseno-oficial.webp')"><div class="sdl-manada-card-body"><span class="ey">IDENTIDAD DE MIEMBRO</span><h3>Credencial</h3><p>Consulta tu credencial digital oficial, código QR y datos de miembro.</p><span class="sdl-card-go">ABRIR CREDENCIAL</span></div></a>
  <a class="sdl-manada-card" href="/la-manada/desafios" data-manada-cover="manada-desafios" style="--img:url('/assets/city-front.webp')"><div class="sdl-manada-card-body"><span class="ey">PONTE A PRUEBA</span><h3>Desafíos</h3><p>Participa en votaciones y trivia y demuestra cuánto conoces Sangre de Luna.</p><span class="sdl-card-go">ENTRAR A DESAFÍOS</span></div></a>
  <a class="sdl-manada-card" href="/la-manada/contenidos" data-manada-cover="manada-contenidos" style="--img:url('/assets/hero.webp')"><div class="sdl-manada-card-body"><span class="ey">ARCHIVO EXCLUSIVO</span><h3>Wallpapers y contenidos</h3><p>Desbloquea imágenes, wallpapers, archivos y piezas especiales para miembros.</p><span class="sdl-card-go">EXPLORAR CONTENIDOS</span></div></a>
  <a class="sdl-manada-card" href="/la-manada/facciones" data-manada-cover="manada-facciones" style="--img:url('/assets/crest.webp')"><div class="sdl-manada-card-body"><span class="ey">ELIGE TU BANDERA</span><h3>Facciones</h3><p>Conoce las facciones de La Manada, sus emblemas y lo que representa cada una.</p><span class="sdl-card-go">VER FACCIONES</span></div></a>
  </div></div></section>`;

  async function applyManadaCovers(portal){
    const welcome=window.SDLWelcome;
    if(!portal||!welcome)return;
    const config=await welcome.readConfig();
    for(const card of portal.querySelectorAll('[data-manada-cover]')){
      const cover=welcome.coverImage(config?.homeCardCovers?.[card.dataset.manadaCover]);
      if(!cover)continue;
      const image=new Image();
      image.addEventListener('load',()=>card.style.setProperty('--img','url('+JSON.stringify(cover)+')'),{once:true});
      image.src=cover;
    }
  }

  function pageHead(title,copy){const e=document.createElement('div');e.className='sdl-private-page-head';e.innerHTML=`<div class="w"><a class="back" href="/la-manada">← VOLVER A LA MANADA</a><h2>${title}</h2><p>${copy}</p></div>`;return e}

  function contentFirst(main,content){
    if(page!=='contenidos'||!main||!content)return;
    main.insertBefore(content,main.firstChild);
    const rank=card=>{const type=(card.querySelector('.ey')?.textContent||'').trim().toUpperCase();if(type.includes('WALLPAPER'))return 0;if(type.includes('IMAGEN'))return 1;return 2};
    let busy=false;
    const sort=()=>{const grid=content.querySelector('.fan-content-grid');if(!grid||busy)return;busy=true;requestAnimationFrame(()=>{const cards=[...grid.children],ordered=[...cards].sort((a,b)=>rank(a)-rank(b));if(ordered.some((c,i)=>c!==cards[i]))ordered.forEach(c=>grid.appendChild(c));busy=false})};
    const host=document.getElementById('fanContent');if(host)new MutationObserver(sort).observe(host,{childList:true,subtree:true});sort();
    requestAnimationFrame(()=>window.scrollTo({top:0,left:0,behavior:'auto'}));
  }

  function privateArea(){
    if(!token()){goAccess('acceso=miembro');return}document.body.classList.remove('locked');document.getElementById('portal')?.classList.add('hidden');
    const main=document.getElementById('fanMain');if(!main)return;document.getElementById('acceso')?.classList.add('sdl-route-hidden');
    const hero=document.querySelector('.manada-hero'),cred=credentialSection(main),factions=document.getElementById('fanFactions')?.closest('.section'),challenges=document.getElementById('fanTrivia')?.closest('.section'),content=document.getElementById('zona');if(challenges)challenges.id='actividades-manada';
    [cred,factions,challenges,content].filter(Boolean).forEach(s=>s.classList.add('sdl-route-hidden'));const syncChallenges=()=>{const section=document.querySelector('.manada-challenges');if(section)section.classList.toggle('sdl-route-hidden',page!=='desafios')};new MutationObserver(syncChallenges).observe(main,{childList:true});syncChallenges();
    const brand=document.querySelector('.brand div');if(brand)brand.innerHTML='<b>La Manada</b><small>ZONA PRIVADA DEL FAN CLUB</small>';
    const top=document.getElementById('topMember');if(top){top.textContent='🐺 LA MANADA';top.addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();goManada()},true)}
    const heroTitle=document.querySelector('.manada-hero h2'),heroText=document.querySelector('.manada-hero .hero-copy p'),toolbar=document.querySelector('.manada-hero .toolbar');if(toolbar)toolbar.innerHTML='<a class="btn pri" href="/la-manada">CENTRO DE LA MANADA</a><a class="btn ghost" href="/">SITIO PRINCIPAL</a>';
    const info={credencial:['MI CREDENCIAL','Tu identidad oficial dentro de La Manada. Consulta tus datos, código QR y opciones de impresión.'],desafios:['DESAFÍOS DE LA MANADA','Pon a prueba tus conocimientos, participa en las decisiones de la comunidad y demuestra tu conexión con Sangre de Luna.'],contenidos:['ARCHIVO DE LA MANADA','Wallpapers, imágenes y contenidos especiales reservados para miembros del Fan Club.'],facciones:['FACCIONES DE LA MANADA','Conoce las banderas, emblemas e identidades que forman la comunidad de Sangre de Luna.']};
    if(!page){if(heroTitle)heroTitle.innerHTML='CENTRO DE <span>LA MANADA</span>';if(heroText)heroText.textContent='Tu territorio privado dentro de Sangre de Luna. Elige una de las áreas de La Manada y entra a un espacio dedicado para cada experiencia.';hero?.insertAdjacentHTML('afterend',cards());applyManadaCovers(document.getElementById('sdlManadaPortal'));document.title='La Manada | Sangre de Luna'}
    else{const [title,copy]=info[page],target={credencial:cred,desafios:challenges,contenidos:content,facciones:factions}[page];if(heroTitle)heroTitle.innerHTML=title.replace('LA MANADA','<span>LA MANADA</span>');if(heroText)heroText.textContent=copy;if(target){target.classList.remove('sdl-route-hidden');if(page==='contenidos')contentFirst(main,target);else target.parentNode?.insertBefore(pageHead(title,copy),target)}document.title=`${title} | La Manada`}
    const desc=document.querySelector('meta[name="description"]');if(desc)desc.content=page?`${info[page][0]}. Zona privada del Fan Club de Sangre de Luna.`:'Centro privado de La Manada: credencial, desafíos, facciones y contenido exclusivo.';
    document.addEventListener('click',e=>{if(e.target?.id==='fanLogout')setTimeout(()=>goAccess('sesion=cerrada'),120)},true);setInterval(()=>{if(!token())goAccess('sesion=expirada')},1200);
  }


  const privatePages={
    credencial:['Mi credencial','Consulta tus datos de miembro, tu código QR y las opciones de impresión.'],
    desafios:['Desafíos de La Manada','Participa en votaciones, trivia y actividades de la comunidad.'],
    contenidos:['Contenido de La Manada','Explora las publicaciones, imágenes y fondos de pantalla reservados para miembros.'],
    facciones:['Facciones de La Manada','Conoce los emblemas y lo que representa cada facción.']
  };

  function useManadaLayout(main){
    if(!main||main.closest('.sdl-manada-frame'))return;
    const [title,copy]=privatePages[page]||['La Manada',isPrivate
      ?'Accede a tu credencial, participa en desafíos y explora el contenido exclusivo.'
      :'Únete al Fan Club oficial de Sangre de Luna y elige tu facción.'];
    const shell=document.createElement('div');
    shell.className='sdl-manada-frame';
    shell.style.setProperty('--manada-cover',archive
      ?"url('/assets/tour-360-salon-trono.webp')"
      :"url('/assets/tour-patio-manada.webp')");
    const links=isPrivate&&token()
      ?[['/la-manada','La Manada'],...Object.entries(privatePages).map(([key,[label]])=>['/la-manada/'+key,label])]
      :[['/fanclub','La Manada']];
    shell.innerHTML=`<aside class="sdl-manada-nav">
      <a class="sdl-manada-brand" href="/"><img src="/api/seo?route=brand-logo" alt="" width="48" height="48"><span>SANGRE DE LUNA</span></a>
      <nav aria-label="Navegación de La Manada">
        <a href="/">Inicio</a>
        ${links.map(([href,label])=>`<a href="${href}"${(href===path||(!isPrivate&&href==='/fanclub')||(path==='/la-manada.html'&&href==='/la-manada'))?' aria-current="page"':''}>${label}</a>`).join('')}
      </nav></aside>
      <div class="sdl-manada-stage"><div class="sdl-manada-head">
        <span class="ey">${isPrivate&&token()?'FAN CLUB · ZONA DE MIEMBROS':'FAN CLUB OFICIAL'}</span>
        <h1 id="sdlManadaTitle">${title}</h1>
        <p>${archive&&!token()?'Inicia sesión para abrir las publicaciones, imágenes y fondos de pantalla del Fan Club.':copy}</p>
      </div></div>`;
    main.setAttribute('aria-labelledby','sdlManadaTitle');
    main.before(shell);
    shell.querySelector('.sdl-manada-stage').appendChild(main);

    if(!isPrivate||!token()){
      const toolbar=main.querySelector('.manada-hero .toolbar');
      if(toolbar)shell.querySelector('.sdl-manada-head').appendChild(toolbar);
      document.body.classList.remove('locked');
      document.getElementById('portal')?.classList.add('out','hidden');
    }
  }

  function archiveGuest(){
    document.body.classList.add('sdl-archive-guest');
    document.body.classList.remove('locked');
    document.getElementById('portal')?.classList.add('out','hidden');
    accessPage();
    bindAccess();
  }

  function boot(){if(!publicChallenges)useManadaLayout(document.getElementById('fanMain'));if(archive){if(!token()){archiveGuest();return}privateArea();document.title='Contenido de la Manada | Sangre de Luna';return}if(isPrivate){privateArea();return}accessPage();bindAccess();const main=document.getElementById('fanMain');if(main)new MutationObserver(accessPage).observe(main,{childList:true,subtree:false});if(params.get('acceso')==='miembro'||params.has('sesion')||['#fanMemberCard','#fanJoinCard'].includes(location.hash)){setTimeout(()=>{revealAccess();if(location.hash==='#fanJoinCard')document.getElementById('fanJoinCard')?.scrollIntoView({block:'start'})},120)}}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();
