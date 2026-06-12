/* ════════════════════════════════════════
   Hopelife – Haupt-JavaScript
   ════════════════════════════════════════ */

/**
 * Hamburger-Menü öffnen / schließen
 */
function toggleMenu(btn) {
  const nav = document.getElementById('main-nav');
  const isOpen = nav.classList.toggle('open');
  btn.setAttribute('aria-expanded', isOpen);
}

/**
 * Aktiven Nav-Link anhand der aktuellen URL markieren
 */
function setActiveNavLink() {
  const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';
  const links = document.querySelectorAll('#main-nav a');

  links.forEach(link => {
    const linkPath = link.getAttribute('href').replace(/\/+$/, '') || '/';
    if (linkPath === currentPath) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

/**
 * Menü schließen wenn außerhalb geklickt wird
 */
function setupOutsideClickClose() {
  document.addEventListener('click', (e) => {
    const nav = document.getElementById('main-nav');
    const hamburger = document.querySelector('.hamburger');
    if (!nav || !hamburger) return;

    if (!nav.contains(e.target) && !hamburger.contains(e.target)) {
      nav.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });
}

/**
 * Initialisierung nach DOM-Ready
 */
document.addEventListener('DOMContentLoaded', () => {
  setActiveNavLink();
  setupOutsideClickClose();
});
