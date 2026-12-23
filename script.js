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

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        // Only animate when a card enters the viewport. Content remains visible without JS.
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.15 });
  for (const card of document.querySelectorAll('.tile, .project, .coming, .connect')) {
    observer.observe(card);
  }
}

const navLinks = document.querySelectorAll('.nav nav a');
navLinks.forEach(link => link.addEventListener('click', () => {
  navLinks.forEach(other => {
    other.classList.remove('active');
    other.removeAttribute('aria-current');
  });
  link.classList.add('active');
  link.setAttribute('aria-current', 'location');
}));
