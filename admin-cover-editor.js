/* Photos and captions shown in the character selector on the home page. */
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
  panel.innerHTML = '<h2>Carrusel de portada</h2><p class="sub">Edita la foto y el texto de cada personaje en la página de Inicio.</p><div class="formgrid"></div>';
  home.parentElement.append(panel);
  const nav = document.getElementById('adminNav');
  const link = document.createElement('button');
  link.type = 'button'; link.dataset.panel = 'cover-carousel'; link.className = 'hidden'; link.textContent = 'Carrusel de portada';
  nav.append(link);
  const admin = () => window.SDLReleaseAdmin;
  const allowed = () => Boolean(admin()?.allowed());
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
    const copyFields = Object.fromEntries([
      ['name', 'Nombre visible'],
      ['role', 'Título o rol narrativo'],
      ['quote', 'Frase del personaje']
    ].map(([field, title]) => {
      const label = document.createElement('label');
      label.textContent = title;
      const control = document.createElement(field === 'quote' ? 'textarea' : 'input');
      control.maxLength = field === 'quote' ? 220 : 70;
      label.append(control);
      return [field, {label, control}];
    }));
    const saveCopy = document.createElement('button');
    saveCopy.type = 'button';
    saveCopy.className = 'btn pri';
    saveCopy.textContent = 'Guardar texto';
    let savedCopy;
    let busy = false;
    let revision = 0;

    function showCopy(raw) {
      const copy = window.SDLWelcome.coverCopy(key, raw);
      Object.entries(copyFields).forEach(([field, {control}]) => {
        if (!savedCopy || control.value === savedCopy[field]) control.value = copy[field];
      });
      savedCopy = copy;
    }

    saveCopy.addEventListener('click', async () => {
      if (!allowed() || saveCopy.disabled) return;
      const request = generation;
      const copy = Object.fromEntries(Object.entries(copyFields)
        .filter(([field, {control}]) => control.value !== savedCopy[field])
        .map(([field, {control}]) => [field, control.value]));
      if (!Object.keys(copy).length) {
        status.textContent = 'Edita un campo antes de guardar.';
        return;
      }
      busy = true;
      revision++;
      status.textContent = 'Guardando…';
      refresh();
      try {
        const saved = await admin().publishCoverCopy(key, copy);
        if (request !== generation) return;
        savedCopy = null;
        showCopy(saved.config.coverCaptions[key]);
        status.textContent = 'Texto publicado.';
        notify('Texto publicado', 'El texto del personaje se actualizó en la portada.');
      } catch (error) {
        if (request !== generation) return;
        status.textContent = error.message || 'No se pudo guardar el texto.';
        notify('No se pudo guardar el texto', status.textContent);
      } finally {
        busy = false;
        refresh();
      }
    });

    function show(url) {
      preview.src = window.SDLWelcome.coverImage(url) || '/assets/' + key + '.webp';
    }
    function refresh() {
      const value = allowed() && !busy;
      input.disabled = !value;
      button.disabled = !value;
      saveCopy.disabled = !value;
      Object.values(copyFields).forEach(({control}) => {
        control.disabled = saveCopy.disabled;
      });
    }
    card.append(preview, label, button, ...Object.values(copyFields).map(field => field.label), saveCopy, status);
    panel.querySelector('.formgrid').append(card);
    card.addEventListener('submit', async event => {
      event.preventDefault();
      if (!allowed()) { notify('Acceso restringido', 'Acceso reservado al superadministrador. Vuelve a iniciar sesión.'); return; }
      if (input.disabled || !input.files[0]) return;
      const request = generation;
      busy = true;
      revision++;
      status.textContent = 'Guardando…';
      refresh();
      try {
        const url = await admin().publishCover(key, input.files[0]);
        if (request !== generation) return;
        show(url);
        input.value = '';
        status.textContent = 'Foto publicada.';
        notify('Foto publicada', 'La foto del personaje se actualizó en la portada.');
      } catch (error) {
        if (request !== generation) return;
        status.textContent = error.message || 'No se pudo guardar la foto.';
        notify('No se pudo guardar la foto', status.textContent);
      } finally {
        busy = false;
        refresh();
      }
    });
    show();
    showCopy();
    refresh();
    return {key, show, showCopy, refresh, status, input, revision: () => revision, resetCopy() { savedCopy = null; showCopy(); }};
  });

  function notify(title, message) {
    const dialog = document.createElement('dialog');
    dialog.className = 'sdl-editor-message';
    dialog.setAttribute('aria-labelledby', 'sdl-cover-message-title');
    const heading = document.createElement('h3');
    heading.id = 'sdl-cover-message-title';
    heading.textContent = title;
    const text = document.createElement('p');
    text.textContent = message;
    const accept = document.createElement('button');
    accept.type = 'button';
    accept.className = 'btn pri';
    accept.textContent = 'Aceptar';
    accept.onclick = () => dialog.close();
    dialog.append(heading, text, accept);
    dialog.addEventListener('close', () => dialog.remove(), {once: true});
    document.body.append(dialog);
    dialog.showModal();
  }
  let generation = 0;
  let authorized = false;
  async function sync() {
    const visible = allowed() && !dashboard.classList.contains('hidden');
    cards.forEach(card => card.refresh());
    if (visible === authorized) return;
    authorized = visible;
    const request = ++generation;
    if (!visible) panel.classList.add('hidden');
    const revisions = cards.map(card => card.revision());
    cards.forEach(card => {
      card.resetCopy();
      card.input.value = '';
      card.status.textContent = visible ? 'Cargando…' : '';
    });
    if (!visible) return;
    function applyConfig(config) {
      if (request !== generation) return;
      cards.forEach((card, index) => {
        if (card.revision() !== revisions[index]) return;
        if (!card.input.files.length) card.show(config.coverCharacters?.[card.key]);
        card.showCopy(config.coverCaptions?.[card.key]);
        if (card.status.textContent === 'Cargando…') card.status.textContent = '';
      });
    }
    // Use the same published configuration as the home page.
    const published = window.SDLWelcome.readConfig();
    published.then(config => { if (config) applyConfig(config); });
    try {
      const data = await admin().readWelcome();
      if (data?.config) {
        await published;
        applyConfig(data.config);
        return;
      }
      if (await published) return;
    } catch {
      if (await published) return;
    }
    if (request !== generation) return;
    cards.forEach(card => {
      if (card.status.textContent === 'Cargando…') card.status.textContent = 'No se pudo consultar la configuración publicada.';
    });
  }

  new MutationObserver(sync).observe(dashboard, {attributes:true, attributeFilter:['class']});
  document.getElementById('adminNav')?.addEventListener('sdl:admin-permissions', sync);
  sync();
})();
