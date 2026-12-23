const theme = document.getElementById('theme');

function applyTheme(dark) {
  document.body.classList.toggle('dark', dark);
  theme.textContent = dark ? '☀' : '☾';
  theme.setAttribute('aria-pressed', String(dark));
  theme.setAttribute('aria-label', dark ? 'Activar tema claro' : 'Activar tema oscuro');
}

try {
  applyTheme(localStorage.getItem('dayana-theme') === 'dark');
} catch {
  applyTheme(false);
}

theme.addEventListener('click', () => {
  const dark = !document.body.classList.contains('dark');
  applyTheme(dark);
  try { localStorage.setItem('dayana-theme', dark ? 'dark' : 'light'); } catch {}
});

const animatedCards = document.querySelectorAll('.portrait, .tile, .project, .coming, .connect');
const motionQuery = matchMedia('(prefers-reduced-motion: reduce)');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    if (motionQuery.matches) return;
    for (const entry of entries) {
      if (!entry.isIntersecting) {
        // Replay when the card fully leaves the screen and enters again.
        entry.target.classList.remove('revealed', 'tap-motion');
        delete entry.target.dataset.entered;
      } else if (entry.intersectionRatio >= .16 && !entry.target.dataset.entered) {
        entry.target.dataset.entered = 'true';
        entry.target.classList.add('revealed');
      }
    }
  }, { threshold: [0, .16] });

  animatedCards.forEach(card => observer.observe(card));
}

// Hover is for pointers; on a touch screen, a card also responds visibly to a tap.
// Do not catch or modify taps on links, buttons, or other controls.
animatedCards.forEach(card => {
  card.addEventListener('animationend', event => {
    if (event.target !== card) return;
    card.classList.remove('revealed', 'tap-motion');
  });
  card.addEventListener('pointerup', event => {
    if (event.pointerType !== 'touch' || motionQuery.matches ||
        event.target.closest('a,button,input')) return;
    card.classList.remove('tap-motion', 'revealed');
    void card.offsetWidth;
    card.classList.add('tap-motion');
  });
});

const navLinks = document.querySelectorAll('.nav nav a');
navLinks.forEach(link => link.addEventListener('click', () => {
  navLinks.forEach(other => {
    other.classList.remove('active');
    other.removeAttribute('aria-current');
  });
  link.classList.add('active');
  link.setAttribute('aria-current', 'location');
}));
