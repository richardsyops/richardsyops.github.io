(() => {
  const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  const root = document.body;
  const themeSelect = document.querySelector("[data-theme-select]");
  const themeKey = "richard-dev-theme";
  const themes = ["dark-tech", "minimal-premium", "modern-creative", "cyberpunk"];
  let savedTheme = null;
  try { savedTheme = localStorage.getItem(themeKey); } catch (_) {}
  const initialTheme = themes.includes(savedTheme) ? savedTheme : "cyberpunk";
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
            const safeUrl = typeof p.url === "string" && /^projects\/[a-z0-9-]+\.html$/.test(p.url) ? p.url : "projects.html";
            const artTypes = ["tracker", "workspace", "exam", "kitchen", "voidwalker", ];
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

  // Guided portfolio terminal: predefined information only; never executes shell commands.
  const terminalForm = document.querySelector("[data-terminal-form]");
  const terminalInput = document.querySelector("[data-terminal-input]");
  const terminalOutput = document.querySelector("[data-terminal-output]");
  const commandButtons = document.querySelectorAll("[data-command]");
  const commandHelp = "Available commands: help, projects, stack, approach, clear.";
  const addTerminalLine = (text, className = "terminal-response") => {
    const line = document.createElement("p");
    line.className = className;
    line.textContent = text;
    terminalOutput.append(line);
  };
  const addTerminalLink = (label, href) => {
    const line = document.createElement("p");
    line.className = "terminal-response";
    const link = document.createElement("a");
    link.href = href;
    link.textContent = label + " ↗";
    link.style.color = "var(--accent)";
    line.append(link);
    terminalOutput.append(line);
  };
  const runPortfolioCommand = rawCommand => {
    if (!terminalOutput) return;
    const command = String(rawCommand || "").trim().toLowerCase();
    if (!command) return;
    if (command === "clear") {
      terminalOutput.replaceChildren();
      addTerminalLine("Session cleared. Type help to see what you can inspect.", "terminal-muted");
      return;
    }
    addTerminalLine("› " + command, "terminal-prompt");
    switch (command) {
      case "help":
        addTerminalLine(commandHelp);
        addTerminalLine("This is a read-only portfolio guide, not a system terminal.");
        break;
      case "projects":
        addTerminalLine("Three featured builds. Open a case study for the implementation notes:");
        addTerminalLink("Multi-LLM Workspace", "projects/multi-llm-workspace.html");
        addTerminalLink("JAMB CBT Simulator", "projects/jamb-cbt-simulator.html");
        addTerminalLink("Nkiru's Kitchen", "projects/nkirus-kitchen.html");
        break;
      case "stack":
        addTerminalLine("Frontend: HTML, CSS, JavaScript. Application work: Python, FastAPI, SQLite. Other tools: Firebase, Git and GitHub.");
        break;
      case "approach":
        addTerminalLine("I start with the user task, map the data and states, build the smallest useful version, then test the edge cases and mobile layout.");
        break;
      default:
        addTerminalLine("Command not recognised. " + commandHelp, "terminal-muted");
    }
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
  };
  terminalForm?.addEventListener("submit", event => {
    event.preventDefault();
    runPortfolioCommand(terminalInput?.value);
    if (terminalInput) terminalInput.value = "";
    terminalInput?.focus();
  });
  commandButtons.forEach(button => button.addEventListener("click", () => {
    runPortfolioCommand(button.dataset.command);
    terminalInput?.focus();
  }));

  // Reveal content as it enters view; leave it visible when motion is reduced.
  const revealItems = document.querySelectorAll("[data-reveal]");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach(item => item.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    revealItems.forEach(item => revealObserver.observe(item));
  }

  // Escape closes the compact navigation for keyboard users.
  document.addEventListener("keydown", event => {
    if (event.key !== "Escape" || !navigation?.classList.contains("open")) return;
    navigation.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
    if (menuButton) menuButton.textContent = "MENU +";
    menuButton?.focus();
  });

})();