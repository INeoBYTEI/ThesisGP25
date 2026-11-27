// Optional enhancement: respect visitors who prefer reduced motion.
(() => {
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const update = () => {
    for (const video of document.querySelectorAll('video')) {
      if (preference.matches) {
        video.autoplay = false;
        video.pause();
      } else {
        video.autoplay = true;
      }
    }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', update, { once: true });
  else update();
  preference.addEventListener?.('change', update);
})();
