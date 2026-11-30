# Pendientes del próximo despliegue conjunto — WEB 2.0

## Estado de la versión
- [x] Admin: recuperar los botones de navegación originales (23e74174); conservar formularios, datos y permisos.
- [x] Bienvenida: impedir el destello de la portada antes de la pantalla inicial, incluida la ruta estática (61dd78e8).
- [ ] Nueva identidad: reemplazar el logotipo institucional por el archivo exacto adjunto por el propietario el 29/11/2026: `Nuevo Logo_Filo Dorado.png` (1330 × 1182, RGBA, 2 664 212 bytes; archivo de conversación file_00000000d18881f598655f3c0d4256b6). No regenerar ni alterar colores, proporciones, transparencia o texto.

## Integración del logo (bloqueante para el próximo paquete conjunto)
- Incorporar el PNG original al repositorio y generar una versión WebP optimizada manteniendo el canal alfa; favicon derivado del mismo arte, sin deformarlo.
- Revisar las referencias verificadas: `brand/web2-logo-v1.webp` (portada, bienvenida, Admin), `assets/logo-oficial.png` (páginas originales, Fan Club, mapa, tour, viaje, webmail, tienda privada y metadatos sociales), `assets/Favicon.png` (mapa, tour, viaje). El CDN de assets apunta a main en varias rutas: usar rutas versionadas del nuevo recurso para no servir logos antiguos ni depender de una rama equivocada.
- Comprobar index.html, web2-concept.html, legacy-index.html, cinematic-welcome.js, admin-studio.css, api/seo.js, fanclub.html, mapa.html, tour.html, viaje.html, webmail.html, api/tienda-preview.js y cualquier otra referencia institucional. Revisar la configuración publicada de bienvenida sin sustituir otros valores ni cambiar permisos. Conservar imágenes narrativas y contenidos históricos intactos.
- Verificar la identidad en escritorio, móvil, Admin autenticado y metadatos; no declarar completado hasta verificar el recurso real servido en producción.
- Publicar las correcciones y el selector global en un único despliegue. Conservar el logo vigente hasta que el propietario cargue el PNG original.

**Decisión posterior del propietario:** la transferencia al repositorio se sustituye por una carga única desde el Admin, mediante la función de marca global descrita abajo. El PNG aún no se ha publicado; ya no bloquea el despliegue de la función.

## Recorridos 360° — ajuste adicional
- [x] Catálogo unificado con los territorios publicados en Supabase, incluidos los cuatro de las capturas según su disponibilidad real. No crear territorios ficticios.
- [x] Enlace directo con slug de territorio e ID de escena, sin repetir selector antiguo; navegación de regreso al portal WEB 2.0. Cambios: a11505cf, db4d35c9, 7221907b, 015b2676.
- [ ] Verificar visualmente los cuatro dominios, cada panorama y los hotspots en producción; conservar territorios no disponibles como Próximamente.
- Incluir en el mismo despliegue de Admin, bienvenida y nuevo logo; no publicar una actualización separada.

## Tarjetas de inicio — Explora el universo
- [x] Enlaces directos de La Ciudadela, Reino del Este y El salón del trono a sus panoramas respectivos, utilizando los IDs de escenas publicados comprobados en Supabase. Mapa de las tierras permanece intacto. Commits 42fc2923 y 4522df90.
- [ ] Validar los cuatro accesos desde la portada en producción junto con los recorridos 360°.

## Apariencia juego y Fan Club, reproductor y personaje destacado
- [x] Rediseño visual del selector real de modos del juego (un jugador y multijugador) y entrada de La Manada, usando la paleta compartida, sin cambiar sus funciones. Commit 8e1d90e3.
- [x] Retirar enlace redundante «Escuchar en el sitio oficial» de las fichas con audio integrado, manteniendo controles de reproducción, biblioteca y navegación musical.
- [x] Bloque editorial independiente de personaje destacado antes de la galería de personajes, con retrato, nombre, rol, extracto y acceso a ficha, dinámico según la configuración del Admin. Eliminar botón de la portada principal. Commits 496a56cb y f635ced8.
- [ ] Verificar la experiencia visual y funcional en producción, escritorio y móvil, incluyendo partida real y acceso a La Manada. El PNG se cargará después desde el Admin.

## Simplificación del editor de bienvenida y ventanas emergentes
- [x] Editor con fondo y logo (archivo o ruta), efectos independientes (nubes, estrellas, resplandor solar/lunar, partículas), frase y texto del botón. Solo Guardar y Previsualizar; carga central automática, permisos de superadministrador intactos.
- [x] Vista previa modal en el mismo Admin, sin publicar; Guardar usa publicación central existente. Mensajes centrados con la identidad del sitio. Si se cambia el fondo se desactivan los fondos móvil/video previos para no ocultar la nueva imagen.
- [x] Estilos compartidos de centrado para modales de contenido, promociones, catálogo, diálogos UX y recorridos. Commits a120471b, d2834f80, a15f16b7, ca14abc0.
- [ ] Validación visual y de guardado autenticado, verificar ventanas emergentes de todos los módulos y confirmaciones nativas restantes; no declarar todo probado antes de publicar.

## Identidad institucional global — implementación 29/11/2026
- [x] Ruta central /api/seo?route=brand-logo que consulta la configuración publicada de bienvenida y usa el logo oficial como respaldo. Pruebas simuladas: configuración ausente, imagen del almacenamiento oficial y rechazo de URL externa no autorizada.
- [x] Enlace de los logotipos institucionales de portada, Admin, Fan Club, juego, mapas, recorridos, viaje, webmail, saga, libro y tienda a la configuración central, preservando diseños de mercancía y recursos narrativos.
- [x] Guardar actualiza el logo global y permite PNG original de hasta 10 MB sin redimensionamiento. Previsualizar no publica.
- [ ] Comprobar el guardado autenticado y todas las vistas tras el despliegue. El propietario deberá cargar el nuevo PNG desde Admin. No se cambió la base de datos.
