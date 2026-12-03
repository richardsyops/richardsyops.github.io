(() => {
  const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  const root = document.body;
  const themeSelect = document.querySelector("[data-theme-select]");
  const themeKey = "richard-dev-theme";
  const themes = ["dark-tech", "minimal-premium", "modern-creative", "cyberpunk"];
  let savedTheme = null;
  try { savedTheme = localStorage.getItem(themeKey); } catch (_) {}
  const initialTheme = themes.includes(savedTheme) ? savedTheme : "minimal-premium";
  root.dataset.theme = initialTheme;
  if (themeSelect) themeSelect.value = initialTheme;
  themeSelect?.addEventListener("change", () => {
    const next = themeSelect.value;
    if (!themes.includes(next)) return;
    root.dataset.theme = next;
    try { localStorage.setItem(themeKey, next); } catch (_) {}
  });

  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".nav");
  menuButton?.addEventListener("click", () => {
    const opened = navigation?.classList.toggle("open") ?? false;
    menuButton.setAttribute("aria-expanded", String(opened));
    menuButton.textContent = opened ? "CLOSE −" : "MENU +";
  });
  navigation?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
    if (menuButton) menuButton.textContent = "MENU +";
  }));
  document.querySelectorAll("[data-year]").forEach(node => node.textContent = new Date().getFullYear());

  const projectGrid = document.querySelector("[data-project-grid]");
  if (projectGrid) {
    fetch("data/projects.json")
      .then(response => { if (!response.ok) throw new Error("Could not load projects"); return response.json(); })
      .then(projects => {
        const search = document.querySelector("[data-project-search]");
        const status = document.querySelector("[data-status-filter]");
        const tech = document.querySelector("[data-tech-filter]");
        const techs = [...new Set(projects.flatMap(p => p.technologies))].sort();
        techs.forEach(item => { const option = document.createElement("option"); option.value = item; option.textContent = item; tech.append(option); });
        const render = () => {
          const query = (search.value || "").trim().toLowerCase();
          const filtered = projects.filter(p => {
            const text = [p.name,p.summary,p.category,...p.technologies].join(" ").toLowerCase();
            return text.includes(query) && (!status.value || p.status === status.value) && (!tech.value || p.technologies.includes(tech.value));
          });
          projectGrid.innerHTML = filtered.length ? filtered.map(p => {
            let art = '<div class="art-terminal">$ initialize workspace<br><span>✓ local service ready</span><br>$ organize ideas_</div>';
            if (p.art === "tracker") art = '<div class="art-map"><i class="pin"></i><i class="pin p2"></i></div>';
            if (p.art === "workspace") art = '<div class="art-window"><small>UNIFIED WORKSPACE</small><strong>One place.<br>Multiple models.</strong></div>';
            if (p.art === "exam") art = '<div class="art-window"><small>CBT PRACTICE</small><strong>60 QUESTIONS<br>02:00:00</strong></div>';
            if (p.art === "kitchen") art = '<div class="art-window"><small>NKIRU’S KITCHEN</small><strong>MENU / ORDER</strong></div>';
            if (p.art === "voidwalker") art = '<div class="art-terminal">VOID-WALKER<br><span>PERSONAL WEBSITE</span></div>';
            if (p.art === "zicora") art = '<div class="art-window"><small>LOCAL DESKTOP ASSISTANT</small><strong>Local first.<br>Actions with approval.</strong></div>';
            if (p.art === "focusforge") art = '<div class="art-window"><small>FOCUSFORGE</small><strong>25:00<br>One step at a time.</strong></div>';
            if (p.art === "campus") art = '<div class="art-window"><small>OYSCATECH RESOURCEHUB</small><strong>Courses.<br>Resources.<br>Community.</strong></div>';
            const safeUrl = typeof p.url === "string" && /^projects\/[a-z0-9-]+\.html$/.test(p.url) ? p.url : "projects.html";
            const artTypes = ["tracker", "workspace", "exam", "kitchen", "voidwalker", "zicora", "focusforge", "campus"];
            const safeArt = artTypes.includes(p.art) ? p.art : "workspace";
            return `<article class="project-card"><a href="${safeUrl}"><div class="project-art ${safeArt}" aria-hidden="true">${art}</div><div class="project-card-body"><div class="meta"><span>${escapeHTML(p.category)}</span><span>${escapeHTML(p.statusLabel)}</span></div><h3>${escapeHTML(p.name)}</h3><p>${escapeHTML(p.summary)}</p><div class="tags">${p.technologies.map(t => `<span class="tag">${escapeHTML(t)}</span>`).join("")}</div><span class="text-link">Explore project ↗</span></div></a></article>`;
          }).join("") : '<div class="empty-state">No projects match those filters. Try a different search.</div>';
          document.querySelector("[data-results-count]").textContent = `${filtered.length} project${filtered.length === 1 ? "" : "s"}`;
        };
        search.addEventListener("input", render);
        [status, tech].forEach(el => el.addEventListener("change", render));
        render();
      })
      .catch(() => { projectGrid.innerHTML = '<p class="notice">Project information could not be loaded. Please refresh the page.</p>'; });
  }
})();