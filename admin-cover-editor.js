/* Photos shown in the character selector on the home page. */
(() => {
  const dashboard = document.getElementById('dashboard');
  const home = dashboard?.querySelector('[data-page="home"]');
  if (!home) return;

  const people = ['Chris', 'Gabriel', 'Ella', 'Varkos', 'Ethan', 'Peter'];
  const panel = document.createElement('section');
  panel.className = 'sdl-welcome-editor';
  panel.id = 'sdlCoverCarousel';
  panel.hidden = true;
  panel.innerHTML = '<h3>Personajes de portada</h3><p class="sub">Reemplaza las fotos que se muestran en la página de Inicio.</p><div class="formgrid"></div>';
  home.append(panel);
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
    const button = document.createElement('button');
    button.className = 'btn pri';
    button.textContent = 'Guardar foto';
    const status = document.createElement('small');
    status.setAttribute('role', 'status');
    function show(url) {
      preview.src = window.SDLWelcome.coverImage(url) || '/assets/' + key + '.webp';
    }
    function enable(value) {
      input.disabled = button.disabled = !value;
    }
    card.append(preview, label, button, status);
    panel.querySelector('.formgrid').append(card);
    card.addEventListener('submit', async event => {
      event.preventDefault();
      if (!admin.allowed() || input.disabled || !input.files[0]) return;
      enable(false);
      status.textContent = 'Guardando…';
      try {
        show(await admin.publishCover(key, input.files[0]));
        input.value = '';
        status.textContent = 'Foto publicada.';
      } catch (error) {
        status.textContent = error.message || 'No se pudo guardar la foto.';
      } finally {
        enable(admin.allowed() && !panel.hidden);
      }
    });
    show();
    enable(false);
    return {key, show, enable, status, input};
  });

  let generation = 0;
  async function sync() {
    const visible = admin.allowed() && !dashboard.classList.contains('hidden');
    if (visible === !panel.hidden) return;
    const request = ++generation;
    panel.hidden = !visible;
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
        if (!card.input.files.length && card.status.textContent !== 'Guardando…') card.show(data?.config?.coverCharacters?.[card.key]);
        if (card.status.textContent !== 'Guardando…') { card.status.textContent = ''; card.enable(admin.allowed()); }
      });
    } catch {
      if (request !== generation) return;
      cards.forEach(card => { if (card.status.textContent !== 'Guardando…') { card.enable(admin.allowed()); card.status.textContent = 'No se pudo consultar la foto guardada. Puedes seleccionar una imagen; el servidor verificará los permisos al guardar.'; } });
    }
  }
  new MutationObserver(sync).observe(dashboard, {attributes:true, attributeFilter:['class']});
  document.getElementById('adminNav')?.addEventListener('sdl:admin-permissions', sync);
  sync();
})();
