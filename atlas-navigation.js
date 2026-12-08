(() => {
  const viewport = document.getElementById('atlasViewport');
  const stage = document.getElementById('stage');
  if (!viewport || !stage) return;

  const image = stage.querySelector('.map-img');
  const zoomOut = document.getElementById('atlasZoomOut');
  const zoomIn = document.getElementById('atlasZoomIn');
  let zoom = 1;
  let ratio = 1.5;
  let drag;

  function layout(next = zoom, reset = false) {
    if (!viewport.clientWidth || !viewport.clientHeight) return;
    const x = viewport.scrollWidth ? (viewport.scrollLeft + viewport.clientWidth / 2) / viewport.scrollWidth : 0.5;
    const y = viewport.scrollHeight ? (viewport.scrollTop + viewport.clientHeight / 2) / viewport.scrollHeight : 0.5;
    zoom = Math.max(1, Math.min(4, next));
    const fit = Math.min(viewport.clientWidth, viewport.clientHeight * ratio);
    viewport.style.setProperty('--atlas-width', Math.floor(fit * zoom) + 'px');
    viewport.style.setProperty('--atlas-height', Math.floor(fit * zoom / ratio) + 'px');
    stage.style.aspectRatio = String(ratio);
    viewport.scrollLeft = (reset ? 0.5 : x) * viewport.scrollWidth - viewport.clientWidth / 2;
    viewport.scrollTop = (reset ? 0.5 : y) * viewport.scrollHeight - viewport.clientHeight / 2;
    zoomOut.disabled = zoom === 1;
    zoomIn.disabled = zoom === 4;
  }

  function fitImage() {
    if (image.naturalWidth && image.naturalHeight) ratio = image.naturalWidth / image.naturalHeight;
    layout(zoom);
  }
  image.addEventListener('load', fitImage);
  fitImage();
  new ResizeObserver(() => layout()).observe(viewport);
  zoomIn.onclick = () => layout(zoom * 1.4);
  zoomOut.onclick = () => layout(zoom / 1.4);
  document.getElementById('atlasReset').onclick = () => layout(1, true);

  // Touch uses the viewport's native scrolling. Mouse users can also grab the map.
  viewport.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse' || event.button !== 0 ||
        event.target.closest('button,a') || zoom === 1) return;
    drag = {id:event.pointerId, x:event.clientX, y:event.clientY, left:viewport.scrollLeft, top:viewport.scrollTop};
    viewport.setPointerCapture(event.pointerId);
    viewport.classList.add('dragging');
    event.preventDefault();
  });
  viewport.addEventListener('pointermove', event => {
    if (drag?.id !== event.pointerId) return;
    viewport.scrollLeft = drag.left + drag.x - event.clientX;
    viewport.scrollTop = drag.top + drag.y - event.clientY;
  });
  viewport.addEventListener('lostpointercapture', () => {
    drag = null;
    viewport.classList.remove('dragging');
  });
})();