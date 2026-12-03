(() => {
  const root = document.documentElement;
  const themeSelect = document.querySelector(".theme-select");
  const allowedThemes = new Set(["midnight", "paper", "neon", "forest"]);

  function applyTheme(theme, persist = true) {
    const selected = allowedThemes.has(theme) ? theme : "midnight";
    root.dataset.theme = selected;
    if (themeSelect) themeSelect.value = selected;
    if (persist) {
      try { localStorage.setItem("dauntless-portfolio-theme", selected); } catch (_) {}
    }
  }

  let savedTheme = "midnight";
  try { savedTheme = localStorage.getItem("dauntless-portfolio-theme") || "midnight"; } catch (_) {}
  applyTheme(savedTheme, false);
  themeSelect?.addEventListener("change", () => applyTheme(themeSelect.value));

  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".site-nav");
  menuButton?.addEventListener("click", () => {
    const open = navigation?.classList.toggle("open") || false;
    menuButton.setAttribute("aria-expanded", String(open));
  });
  navigation?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuButton?.setAttribute("aria-expanded", "false");
    });
  });

  const filters = document.querySelectorAll("[data-filter]");
  const cards = document.querySelectorAll(".project-card[data-category]");
  filters.forEach((button) => {
    button.addEventListener("click", () => {
      const selected = button.dataset.filter;
      filters.forEach((item) => {
        const active = item === button;
        item.classList.toggle("active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      cards.forEach((card) => {
        card.hidden = selected !== "all" && card.dataset.category !== selected;
      });
    });
  });

  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });
})();
