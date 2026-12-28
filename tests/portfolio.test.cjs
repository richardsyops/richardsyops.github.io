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
  "projects/multi-llm-workspace.html",
  "projects/jamb-cbt-simulator.html",
  "projects/nkirus-kitchen.html",
  "projects/myyear-recap.html",
  "projects/skillforge-learning.html",
  "projects/family-location-tracker.html",
  "projects/december-product-lab.html",
  "projects/voidwalker-website.html",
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
  assert.equal(projects.length, 7);
  for (const project of projects) {
    assert.ok(project.name);
    assert.ok(project.summary);
    assert.ok(Array.isArray(project.technologies));
    assert.ok(fs.existsSync(path.join(root, project.url)), "missing " + project.url);
  }
});

test("Nkiru's Kitchen project entry exposes its deployed demo and honest status", () => {
  const projects = JSON.parse(read("data/projects.json"));
  const kitchen = projects.find(project => project.name === "Nkiru's Kitchen");
  assert.ok(kitchen);
  assert.equal(kitchen.demoUrl, "https://richardsyops.github.io/Nkiru-s-Kitchen/");
  assert.equal(kitchen.status, "experiment");
  assert.match(kitchen.statusLabel, /Live demo/);
  assert.match(kitchen.summary, /browser-only demo checkout/);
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
  assert.match(read("projects/jamb-cbt-simulator.html"), /github\.com\/richardsyops\/jamb-cbt-practice/);
  assert.match(read("projects/multi-llm-workspace.html"), /github\.com\/richardsyops\/Multi-LLM-Unified-Workspace/);
  assert.match(read("projects/nkirus-kitchen.html"), /github\.com\/richardsyops\/Nkiru-s-Kitchen/);
  assert.match(read("projects/myyear-recap.html"), /github\.com\/richardsyops\/myyear-recap/);
  assert.match(read("projects/skillforge-learning.html"), /github\.com\/richardsyops\/skillforge-learning/);
  assert.ok(read("projects/family-location-tracker.html").includes("https://github.com/Team-Daredevil/Family-location-tracker-"));
  assert.match(read("projects/december-product-lab.html"), /github\.com\/richardsyops\/december-projects-hub/);
  assert.match(read("projects/voidwalker-website.html"), /ARCHIVED PROJECT/);
  assert.match(read("projects/voidwalker-website.html"), /href="\.\.\/index\.html"/);
});

test("Nkiru's Kitchen case study links to the live site and states demo limitations", () => {
  const html = read("projects/nkirus-kitchen.html");
  assert.match(html, /https:\/\/richardsyops\.github\.io\/Nkiru-s-Kitchen\//);
  assert.match(html, /Open live demo/);
  assert.match(html, /no real order is sent/);
  assert.match(html, /no payment is collected/);
  assert.match(html, /rel="noopener noreferrer"/);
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

test("homepage replaces the decorative monogram with a safe interactive workbench", () => {
  const html = read("index.html");
  const js = read("script.js");
  assert.match(html, /data-terminal-form/);
  assert.match(html, /data-terminal-output/);
  assert.match(html, /data-command="projects"/);
  assert.match(html, /Software with/);
  assert.doesNotMatch(html, /BUILD<br>WITH INTENT/);
  assert.match(js, /Guided portfolio terminal/);
  assert.match(js, /never executes shell commands/);
  for (const command of ["help", "projects", "stack", "approach", "clear"]) {
    assert.ok(js.includes('case "' + command + '"') || command === "clear");
  }
});

test("homepage project previews and copy are specific without fabricated metrics", () => {
  const html = read("index.html");
  assert.match(html, /mock-workspace/);
  assert.match(html, /mock-exam/);
  assert.match(html, /mock-kitchen/);
  assert.match(html, /resumable attempts/);
  assert.match(html, /demo-only order flow/);
  assert.doesNotMatch(html, /\b(?:10k\+|99\.9%|1000\+ users)\b/i);
  assert.doesNotMatch(html, /Ideas into|Curious by nature|Let's make.*matter/);
});

test("theme system has distinct surface treatments and accessible reveal behavior", () => {
  const css = read("styles.css");
  const js = read("script.js");
  for (const theme of ["cyberpunk", "dark-tech", "minimal-premium", "modern-creative"]) {
    assert.match(css, new RegExp('body\\[data-theme="' + theme + '"\\]'));
  }
  assert.match(css, /--page-texture/);
  assert.match(css, /prefers-reduced-motion/);
  assert.match(js, /IntersectionObserver/);
  assert.match(js, /prefers-reduced-motion/);
  assert.match(js, /event\.key !== "Escape"/);
});


test("all pages provide search descriptions and safe external new-tab links", () => {
  for (const page of pages) {
    const html = read(page);
    assert.match(html, /<html[^>]+lang=["']en["']/i, page);
    assert.match(html, /<meta\s+name="description"\s+content="[^"]{40,}"/i, page);
    for (const image of html.matchAll(/<img\b[^>]*>/gi)) {
      assert.match(image[0], /\balt=["'][^"']*["']/i, page + " image needs alt text");
    }
    for (const link of html.matchAll(/<a\b[^>]*target=["']_blank["'][^>]*>/gi)) {
      assert.match(link[0], /\brel=["'][^"']*noopener[^"']*["']/i, page + " new-tab link needs noopener");
    }
  }
});

test("project statuses use the supported honest labels and live demo URLs are HTTPS", () => {
  const projects = JSON.parse(read("data/projects.json"));
  const statuses = new Set(["development", "experiment", "prototype", "live-demo", "completed"]);
  for (const project of projects) {
    assert.ok(statuses.has(project.status), project.name + " has an unsupported status");
    if (project.demoUrl) assert.equal(new URL(project.demoUrl).protocol, "https:");
  }
});
