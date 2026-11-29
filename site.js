/* Optional progressive enhancement. All information remains available without JS. */
(() => {
  'use strict';
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('navigation');
  if (!toggle || !nav) return;
  const narrow = window.matchMedia('(max-width: 810px)');
  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  };
  const syncLayout = () => {
    setOpen(false);
    toggle.hidden = !narrow.matches;
  };
  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (event) => {
    if (narrow.matches && event.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });
  if (typeof narrow.addEventListener === 'function') narrow.addEventListener('change', syncLayout);
  else narrow.addListener(syncLayout);
  document.documentElement.classList.add('js');
  syncLayout();
})();
