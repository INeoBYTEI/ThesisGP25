// Lightweight image/video loader for the static GitHub Pages thesis.
(() => {
  const files = window.HEXMACHIA_MEDIA || {};
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-media-key]').forEach(figure => {
    const path = files[figure.dataset.mediaKey];
    if (!path) return;
    const frame = figure.querySelector('.media-frame');
    if (!frame) return;
    const isVideo = /\.(mp4|webm)(?:[?#].*)?$/i.test(path);
    const el = document.createElement(isVideo ? 'video' : 'img');
    if (isVideo) {
      el.muted = true;
      el.defaultMuted = true;
      el.loop = true;
      el.playsInline = true;
      el.controls = true;
      el.autoplay = !prefersReducedMotion;
      el.preload = 'metadata';
      el.poster = path.replace(/\.(mp4|webm)([?#].*)?$/i, '-poster.webp');
      el.setAttribute('aria-label', figure.dataset.caption || 'Hexmachia demonstration video');
      const source = document.createElement('source');
      source.src = path;
      source.type = path.toLowerCase().includes('.webm') ? 'video/webm' : 'video/mp4';
      el.append(source);
      frame.replaceChildren(el);
      figure.classList.add('is-filled');
    } else {
      el.alt = figure.dataset.caption || 'Hexmachia report image';
      el.loading = 'lazy';
      el.decoding = 'async';
      el.addEventListener('load', () => {
        frame.replaceChildren(el);
        figure.classList.add('is-filled');
      }, { once: true });
      el.addEventListener('error', () => {
        console.warn('Could not load report image:', path);
      }, { once: true });
      el.src = path;
    }
  });
})();
