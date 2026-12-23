// Quest Campervans · interacciones mínimas
document.addEventListener('DOMContentLoaded', () => {
  // Menú móvil accesible
  const toggle = document.querySelector('.site-header__toggle');
  const nav = document.querySelector('.site-header__nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('site-header__nav--open', !open);
    });
  }

  // Filtros de consejos (estado visual con aria-pressed)
  document.querySelectorAll('.btn--chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const pressed = chip.getAttribute('aria-pressed') === 'true';
      chip.setAttribute('aria-pressed', String(!pressed));
    });
  });
});
