(() => {
  const root = document.documentElement;
  const menu = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");
  const theme = document.querySelector(".theme-toggle");
  const links = [...nav.querySelectorAll("a")];
  function menuOpen(open) {
    nav.classList.toggle("open", open);
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  }
  menu.addEventListener("click", () => menuOpen(menu.getAttribute("aria-expanded") !== "true"));
  links.forEach(link => link.addEventListener("click", () => menuOpen(false)));
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
      menuOpen(false);
      menu.focus();
    }
  });
  function setTheme(value) {
    root.dataset.theme = value;
    theme.textContent = value === "light" ? "☾" : "☀";
    theme.setAttribute("aria-label", value === "light" ? "Activar tema oscuro" : "Activar tema claro");
  }
  let saved;
  try { saved = localStorage.getItem("dayana-theme"); } catch {}
  setTheme(saved === "light" ? "light" : "dark");
  theme.addEventListener("click", () => {
    const value = root.dataset.theme === "light" ? "dark" : "light";
    setTheme(value);
    try { localStorage.setItem("dayana-theme", value); } catch {}
  });
  const sections = links.map(link => document.querySelector(link.hash)).filter(Boolean);
  function updateSection() {
    let current = sections[0];
    for (const section of sections) if (section.getBoundingClientRect().top <= 110) current = section;
    if (window.scrollY + innerHeight >= document.documentElement.scrollHeight - 3) current = sections.at(-1);
    links.forEach(link => {
      if (link.hash === "#" + current.id) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
  window.addEventListener("scroll", updateSection, {passive:true});
  window.addEventListener("resize", updateSection);
  updateSection();
})();
