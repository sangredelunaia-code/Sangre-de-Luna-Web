(() => {
  const groups = {
    'Más allá de la pantalla': [
      ['soundtrack', 'Banda sonora', 'hero-0-1.webp'],
      ['gallery', 'Galería', 'tour-360-patio.webp'],
      ['game', 'Ecos de la Ciudadela', 'tour-360-murallas.webp'],
      ['store', 'Tienda oficial', 'crest.webp']
    ],
    'Forma parte de La Manada': [
      ['fanclub', 'Fan Club', 'credencial-diseno-oficial.webp'],
      ['challenges', 'Desafíos', 'lykos-guardian-approved.webp'],
      ['journey', 'Mi viaje', 'credencial-lobo-luna.webp']
    ],
    'Tarjetas de la zona privada de La Manada': [
      ['manada-credencial', 'Credencial', 'credencial-diseno-oficial.webp'],
      ['manada-desafios', 'Desafíos', 'city-front.webp'],
      ['manada-contenidos', 'Wallpapers y contenidos', 'hero.webp'],
      ['manada-facciones', 'Facciones', 'crest.webp']
    ],
    'Encabezados de sección': [
      ['characters-header', 'Personajes · Conoce a los protagonistas', 'chris.webp'],
      ['episodios-header', 'Episodios', 'mesa-mapa-ciudadela.webp'],
      ['historias-header', 'Historias', 'mesa-mapa-ciudadela.webp'],
      ['musica-header', 'Música', 'hero.webp'],
      ['galeria-header', 'Galería', 'tour-360-patio.webp'],
      ['universo-header', 'Universo', 'tour-360-dron.webp'],
      ['multimedia-header', 'Multimedia', 'tour-360-patio.webp'],
      ['manada-header', 'La Manada', 'tour-360-salon-trono.webp'],
      ['tour-header', 'Recorridos 360°', 'tour-360-dron.webp'],
      ['mapa-header', 'Mapa', 'mapa-tierras-sangre-de-luna.webp'],
      ['viaje-header', 'Mi viaje', 'tour-360-dron.webp'],
      ['desafios-header', 'Desafíos', 'hero.webp']
    ]
  };
  const welcome = window.SDLWelcome;
  if (!welcome) return;
  const dashboard = document.getElementById('dashboard');
  const nav = document.getElementById('adminNav');
  const main = dashboard?.querySelector('main');

  if (!main || !nav) {
    welcome.readConfig().then(config => {
      document.querySelectorAll('#contenido [data-home-cover], main [data-home-cover]').forEach(image => {
        const cover = welcome.coverImage(config?.homeCardCovers?.[image.dataset.homeCover]);
        if (cover) image.src = cover;
      });
    });
    return;
  }

  const admin = () => window.SDLReleaseAdmin;
  const allowed = () => Boolean(admin()?.allowed()) && !dashboard.classList.contains('hidden');
  const tab = document.createElement('button');
  tab.type = 'button';
  tab.dataset.panel = 'home-card-covers';
  tab.className = 'hidden';
  tab.textContent = 'Portadas de Inicio y secciones';
  const panel = document.createElement('section');
  panel.className = 'panel hidden sdl-welcome-editor';
  panel.dataset.page = tab.dataset.panel;
  panel.innerHTML = '<h2>Portadas de Inicio y secciones</h2><p class="sub">JPG, PNG o WebP de hasta 10 MB.</p>';
  const refresh = [];

  function notice(title, message) {
    const dialog = document.createElement('dialog');
    dialog.className = 'sdl-editor-message';
    dialog.setAttribute('aria-label', title);
    const heading = document.createElement('h3');
    heading.textContent = title;
    const copy = document.createElement('p');
    copy.textContent = message;
    const button = document.createElement('button');
    button.className = 'btn pri';
    button.textContent = 'Aceptar';
    button.onclick = () => dialog.close();
    dialog.append(heading, copy, button);
    dialog.addEventListener('close', () => dialog.remove(), {once:true});
    document.body.append(dialog);
    dialog.showModal();
  }

  for (const [group, entries] of Object.entries(groups)) {
    const heading = document.createElement('h3');
    heading.textContent = group;
    const grid = document.createElement('div');
    grid.className = 'formgrid';
    panel.append(heading, grid);
    for (const [key, title, defaultImage] of entries) {
      const form = document.createElement('form');
      form.className = 'fld';
      const label = document.createElement('label');
      label.textContent = title;
      const image = document.createElement('img');
      image.alt = title;
      image.loading = 'lazy';
      image.style.cssText = 'width:100%;aspect-ratio:16/9;object-fit:cover;display:block';
      const file = document.createElement('input');
      file.type = 'file';
      file.accept = 'image/jpeg,image/png,image/webp';
      file.required = true;
      label.append(file);
      const save = document.createElement('button');
      save.type = 'submit';
      save.className = 'btn pri';
      save.textContent = 'Guardar portada';
      const status = document.createElement('small');
      status.setAttribute('role', 'status');
      const guide = document.createElement('small');
      const isHeader = key.endsWith('-header');
      guide.textContent = isHeader ? '1920 × 800 px · 12:5 recomendado' : '1280 × 720 px · 16:9 recomendado';
      if (isHeader) {
        image.style.aspectRatio = '12 / 5';
        image.style.objectPosition = 'center 40%';
      }
      form.append(image, label, guide, save, status);
      grid.append(form);

      let saved = '/assets/' + defaultImage, preview = '', busy = false;
      function update() { file.disabled = save.disabled = busy || !allowed(); }
      refresh.push(update);
      function show() {
        if (preview) URL.revokeObjectURL(preview);
        preview = file.files[0] ? URL.createObjectURL(file.files[0]) : '';
        image.src = preview || saved;
      }
      show();
      welcome.readConfig().then(config => {
        if (busy || status.textContent) return;
        saved = welcome.coverImage(config?.homeCardCovers?.[key]) || saved;
        if (!file.files.length) show();
      });
      file.onchange = show;
      form.onsubmit = async event => {
        event.preventDefault();
        if (!allowed() || busy || !file.files[0]) return;
        busy = true;
        status.textContent = 'Guardando…';
        update();
        try {
          saved = await admin().publishCover(key, file.files[0], 'homeCardCovers');
          file.value = '';
          show();
          status.textContent = 'Portada publicada.';
          notice('Portada publicada', isHeader ? 'La portada de ' + title + ' se actualizó.' : title + ' se actualizó en Inicio.');
        } catch (error) {
          status.textContent = error.message || 'No se pudo guardar la portada.';
          notice('No se pudo guardar la portada', status.textContent);
        } finally {
          busy = false;
          update();
        }
      };
      update();
    }
  }
  main.append(panel);
  nav.append(tab);
  const sync = () => refresh.forEach(update => update());
  nav.addEventListener('sdl:admin-permissions', sync);
  new MutationObserver(sync).observe(dashboard, {attributes:true, attributeFilter:['class']});
})();