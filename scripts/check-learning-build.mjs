import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import path from "node:path";

const sitemap = await readFile("dist/sitemap.xml", "utf8");
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]));
assert.ok(urls.length >= 30, "Expected the homepage and all learning pages");
assert.equal(new Set(urls.map(u => u.href)).size, urls.length, "Duplicate sitemap URLs");
for (const url of urls) {
  assert.equal(url.origin, "https://charankumar.com");
  if (url.pathname === "/") continue;
  const html = await readFile(path.join("dist", url.pathname.slice(1) + ".html"), "utf8");
  assert.ok(html.includes(`rel="canonical" href="${url.href}"`), `Canonical missing: ${url}`);
  assert.equal((html.match(/<h1[ >]/g) ?? []).length, 1, `Expected one H1: ${url}`);
  assert.ok(html.includes('name="description"') && html.includes('application/ld+json'), `Metadata missing: ${url}`);
  for (const match of html.matchAll(/href="(\/(?:system-design|blog)(?:\/[^"#?]*)?)"/g)) {
    await access(path.join("dist", match[1].slice(1) + ".html"));
  }
}
await access("dist/index.html");
await access("dist/ads.txt");
await access("dist/robots.txt");
console.log(`Validated ${urls.length - 1} static learning URLs, internal links and metadata.`);
