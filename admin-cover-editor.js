/* Photos shown in the character selector on the home page. */
(() => {
  const dashboard = document.getElementById('dashboard');
  const home = dashboard?.querySelector('[data-page="home"]');
  if (!home) return;

  const people = ['Chris', 'Gabriel', 'Ella', 'Varkos', 'Ethan', 'Peter'];
  const panel = document.createElement('section');
  panel.className = 'panel hidden sdl-welcome-editor';
  panel.dataset.page = 'cover-carousel';
  panel.id = 'sdlCoverCarousel';
  panel.hidden = false;
  panel.innerHTML = '<h2>Carrusel de portada</h2><p class="sub">Reemplaza las fotos que se muestran en la página de Inicio.</p><div class="formgrid"></div>';
  home.parentElement.append(panel);
  const nav = document.getElementById('adminNav');
  const link = document.createElement('button');
  link.type = 'button'; link.dataset.panel = 'cover-carousel'; link.className = 'hidden'; link.textContent = 'Carrusel de portada';
  nav.append(link);
  const admin = window.SDLReleaseAdmin;
  const cards = people.map(name => {
    const key = name.toLowerCase();
    const card = document.createElement('form');
    card.className = 'fld';
    const preview = document.createElement('img');
    preview.alt = name;
    preview.loading = 'lazy';
    preview.style.cssText = 'width:100%;height:140px;object-fit:contain';
    const label = document.createElement('label');
    label.textContent = name;
    const input = document.createElement('input');
    input.type = 'file';
    input.id = 'cover-portrait-' + key;
    input.accept = 'image/jpeg,image/png,image/webp';
    input.required = true;
    label.append(input);
    const guide = document.createElement('small'); guide.textContent = 'Retrato vertical 4:5 recomendado · JPG, PNG o WebP';
    input.addEventListener('change', () => { if(input.files[0]) { const url = URL.createObjectURL(input.files[0]); preview.onload = preview.onerror = () => URL.revokeObjectURL(url); preview.src = url; } });
    const button = document.createElement('button');
    button.className = 'btn pri';
    button.textContent = 'Guardar foto';
    const status = document.createElement('small');
    status.setAttribute('role', 'status');
    function show(url) {
      preview.src = window.SDLWelcome.coverImage(url) || '/assets/' + key + '.webp';
    }
    function enable(value) {
      input.disabled = !value;
      button.disabled = !value;
    }
    card.append(preview, label, button, status);
    panel.querySelector('.formgrid').append(card);
    card.addEventListener('submit', async event => {
      event.preventDefault();
      if (!admin.allowed()) { notify('Acceso reservado al superadministrador. Vuelve a iniciar sesión.'); return; }
      if (input.disabled || !input.files[0]) return;
      enable(false);
      status.textContent = 'Guardando…';
      try {
        show(await admin.publishCover(key, input.files[0]));
        input.value = '';
        status.textContent = 'Foto publicada.';
        notify('Foto publicada correctamente.');
      } catch (error) {
        status.textContent = error.message || 'No se pudo guardar la foto.';
        notify(status.textContent);
      } finally {
        enable(admin.allowed() && authorized);
      }
    });
    show();
    enable(false);
    return {key, show, enable, status, input};
  });

  function notify(message) { const d = document.createElement('dialog'); d.style.cssText = 'background:var(--sdl-panel,#101820);color:var(--sdl-text,#fff);border:1px solid var(--sdl-edge,#888);padding:24px;max-width:min(90vw,440px);border-radius:0'; const p=document.createElement('p'); p.textContent=message; const b=document.createElement('button'); b.className='btn'; b.textContent='Aceptar'; b.onclick=()=>d.close(); d.append(p,b); document.body.append(d); d.addEventListener('close',()=>d.remove(),{once:true}); d.showModal(); }
  let generation = 0;
  let authorized = false;
  async function sync() {
    const visible = admin.allowed() && !dashboard.classList.contains('hidden');
    if (visible === authorized) return;
    authorized = visible;
    const request = ++generation;
    if (!visible) panel.classList.add('hidden');
    cards.forEach(card => {
      card.enable(visible);
      card.input.value = '';
      card.status.textContent = visible ? 'Cargando…' : '';
    });
    if (!visible) return;
    try {
      const data = await admin.readWelcome();
      if (request !== generation) return;
      cards.forEach(card => {
        if (!card.input.files.length) card.show(data?.config?.coverCharacters?.[card.key]);
        card.status.textContent = '';
        card.enable(true);
      });
    } catch {
      if (request !== generation) return;
      cards.forEach(card => { card.enable(admin.allowed()); card.status.textContent = 'No se pudo consultar la foto guardada. Puedes seleccionar una imagen; el servidor verificará los permisos al guardar.'; });
    }
  }
  new MutationObserver(sync).observe(dashboard, {attributes:true, attributeFilter:['class']});
  document.getElementById('adminNav')?.addEventListener('sdl:admin-permissions', sync);
  nav.addEventListener('click', event => { if(event.target.closest('[data-panel]')?.dataset.panel === 'cover-carousel') { if(admin.allowed()) { cards.forEach(card => { if(card.status.textContent !== 'Guardando…') card.enable(true); }); } sync(); } });
  function refreshControls() {
    const permitted = !!admin?.allowed() && !dashboard.classList.contains('hidden') && !panel.classList.contains('hidden');
    if (permitted) cards.forEach(card => { if(card.status.textContent !== 'Guardando…') card.enable(true); });
    else cards.forEach(card => card.enable(false));
  }
  new MutationObserver(refreshControls).observe(panel,{attributes:true,attributeFilter:['class','hidden']});
  nav.addEventListener('sdl:admin-permissions',refreshControls);
  document.addEventListener('click',()=>queueMicrotask(refreshControls));
  sync();
  refreshControls();
})();
