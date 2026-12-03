import { readFile, access } from "node:fs/promises";
import path from "node:path";

const html = await readFile("index.html", "utf8");
const errors = [];
if (!/<title>[^<]+<\/title>/i.test(html)) errors.push("index.html is missing a title.");
for (const match of html.matchAll(/\b(?:href|src)=["']([^"'#]+)["']/gi)) {
  const ref = match[1].trim();
  if (!ref || /^(?:https?:|mailto:|tel:|data:|javascript:|\/\/)/i.test(ref)) continue;
  const local = decodeURIComponent(ref.split(/[?#]/, 1)[0]);
  if (!local) continue;
  try { await access(path.resolve(process.cwd(), local)); }
  catch { errors.push(`Missing local target: ${ref}`); }
}
for (const image of html.matchAll(/<img\b[^>]*>/gi)) {
  if (!/\balt=["'][^"']*["']/i.test(image[0])) errors.push("An image is missing alt text.");
}
if (errors.length) {
  console.error(errors.map(error => `- ${error}`).join("\n"));
  process.exit(1);
}
console.log("Portfolio integrity passed.");
