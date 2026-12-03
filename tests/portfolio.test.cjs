const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const pages = ["index.html", "about.html", "projects.html", "contact.html"];
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");

test("all portfolio pages share navigation, stylesheet, script and theme selector", () => {
  for (const page of pages) {
    const html = read(page);
    assert.match(html, /href="styles\.css"/, page);
    assert.match(html, /src="script\.js"/, page);
    assert.match(html, /class="theme-select"/, page);
    assert.match(html, /href="about\.html"/, page);
    assert.match(html, /href="projects\.html"/, page);
    assert.match(html, /href="contact\.html"/, page);
  }
});

test("four named themes are available and persisted", () => {
  const html = pages.map(read).join("\n");
  const js = read("script.js");
  for (const theme of ["midnight", "paper", "neon", "forest"]) {
    assert.match(html, new RegExp('option value="' + theme + '"'));
    assert.match(read("styles.css"), new RegExp('data-theme="' + theme + '"'));
  }
  assert.match(js, /localStorage\.setItem\("dauntless-portfolio-theme"/);
  assert.match(js, /localStorage\.getItem\("dauntless-portfolio-theme"/);
});

test("project cards link to the actual project repositories", () => {
  const html = pages.map(read).join("\n");
  for (const url of [
    "https://github.com/Team-Daredevil/Family-location-tracker-",
    "https://github.com/richardsyops/jamb-cbt-practice",
    "https://github.com/richardsyops/Multi-LLM-Unified-Workspace",
    "https://github.com/richardsyops/Nkiru-s-Kitchen"
  ]) {
    assert.ok(html.includes(url), "missing project link: " + url);
  }
});

test("project archive has accessible category filters", () => {
  const html = read("projects.html");
  assert.match(html, /aria-label="Filter projects"/);
  assert.match(html, /data-filter="all"/);
  assert.match(html, /data-filter="web"/);
  assert.match(html, /data-filter="software"/);
  assert.match(html, /data-filter="design"/);
  assert.match(read("script.js"), /aria-pressed/);
});

test("pages do not contain placeholder links", () => {
  for (const page of pages) {
    assert.doesNotMatch(read(page), /href="#"/, page + " has a placeholder link");
  }
});
