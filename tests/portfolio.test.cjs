const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const pages = [
  "index.html",
  "about.html",
  "projects.html",
  "contact.html",
  "projects/family-location-tracker.html",
  "projects/multi-llm-workspace.html",
  "projects/jamb-cbt-simulator.html",
  "projects/nkirus-kitchen.html",
  "projects/voidwalker-website.html",
  "projects/zicora-local-assistant.html",
  "projects/focusforge-study-hub.html",
  "projects/oyscatech-resourceshub.html"
];
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");

test("all public pages include shared navigation, theme control and local assets", () => {
  for (const page of pages) {
    const html = read(page);
    const nested = page.startsWith("projects/");
    assert.match(html, /<title>/i, page);
    assert.match(html, /data-theme-select/, page);
    assert.match(html, /Dark Tech/);
    assert.match(html, /Minimalist Premium/);
    assert.match(html, /Modern Creative/);
    assert.match(html, /Cyberpunk/);
    assert.match(html, nested ? /\.\.\/styles\.css/ : /href="styles\.css"/, page);
    assert.match(html, nested ? /\.\.\/script\.js/ : /src="script\.js"/, page);
  }
});

test("project directory data is valid and every case-study route exists", () => {
  const projects = JSON.parse(read("data/projects.json"));
  assert.equal(projects.length, 8);
  for (const project of projects) {
    assert.ok(project.name);
    assert.ok(project.summary);
    assert.ok(Array.isArray(project.technologies));
    assert.ok(fs.existsSync(path.join(root, project.url)), "missing " + project.url);
  }
});

test("project directory exposes search, status and technology filters", () => {
  const html = read("projects.html");
  const js = read("script.js");
  assert.match(html, /data-project-search/);
  assert.match(html, /data-status-filter/);
  assert.match(html, /data-tech-filter/);
  assert.match(html, /data-project-grid/);
  assert.match(js, /data-results-count/);
  assert.match(js, /data-project-search/);
});

test("case studies link to the verified source repositories", () => {
  assert.match(read("projects/family-location-tracker.html"), /github\.com\/Team-Daredevil\/Family-location-tracker-/);
  assert.match(read("projects/jamb-cbt-simulator.html"), /github\.com\/richardsyops\/jamb-cbt-practice/);
  assert.match(read("projects/multi-llm-workspace.html"), /github\.com\/richardsyops\/Multi-LLM-Unified-Workspace/);
  assert.match(read("projects/nkirus-kitchen.html"), /github\.com\/richardsyops\/Nkiru-s-Kitchen/);
  assert.match(read("projects/voidwalker-website.html"), /github\.com\/richardsyops\/voidwalker/);
  assert.ok(read("projects/zicora-local-assistant.html").includes("github.com/richarddeveops/agent-ai"));
  assert.ok(read("projects/focusforge-study-hub.html").includes("github.com/richarddeveops/focusforge-study-hub"));
  assert.ok(read("projects/oyscatech-resourceshub.html").includes("github.com/richarddeveops/oyscatech-resourceshub"));
});

test("contact page does not pretend to submit a non-functional contact form", () => {
  const html = read("contact.html");
  assert.match(html, /github\.com\/richardsyops/);
  assert.doesNotMatch(html, /<form\b/i);
});

test("theme preference and menu interactions are implemented", () => {
  const js = read("script.js");
  const css = read("styles.css");
  for (const theme of ["dark-tech", "minimal-premium", "modern-creative", "cyberpunk"]) {
    assert.ok(css.includes(theme), "missing theme style: " + theme);
  }
  assert.match(js, /richard-dev-theme/);
  assert.match(js, /localStorage\.setItem/);
  assert.match(js, /aria-expanded/);
  assert.match(css, /prefers-reduced-motion/);
});

test("project card rendering escapes content and constrains internal routes", () => {
  const js = read("script.js");
  assert.match(js, /escapeHTML/);
  assert.match(js, /safeUrl/);
  assert.ok(js.includes("const safeUrl = typeof p.url"));
});
