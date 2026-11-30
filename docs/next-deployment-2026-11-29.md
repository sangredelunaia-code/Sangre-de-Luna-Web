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
- Publicar las tres correcciones en un único despliegue, cuando Vercel permita y esté preparado el recurso binario. No publicar un logo provisional.

**Bloqueo actual:** falta transferir el archivo binario adjunto al repositorio; este documento registra la solicitud, no acredita que el logo ya esté incorporado.

## Recorridos 360° — ajuste adicional
- [x] Catálogo unificado con los territorios publicados en Supabase, incluidos los cuatro de las capturas según su disponibilidad real. No crear territorios ficticios.
- [x] Enlace directo con slug de territorio e ID de escena, sin repetir selector antiguo; navegación de regreso al portal WEB 2.0. Cambios: a11505cf, db4d35c9, 7221907b, 015b2676.
- [ ] Verificar visualmente los cuatro dominios, cada panorama y los hotspots en producción; conservar territorios no disponibles como Próximamente.
- Incluir en el mismo despliegue de Admin, bienvenida y nuevo logo; no publicar una actualización separada.

## Tarjetas de inicio — Explora el universo
- [x] Enlaces directos de La Ciudadela, Reino del Este y El salón del trono a sus panoramas respectivos, utilizando los IDs de escenas publicados comprobados en Supabase. Mapa de las tierras permanece intacto. Commits 42fc2923 y 4522df90.
- [ ] Validar los cuatro accesos desde la portada en producción junto con los recorridos 360°.
