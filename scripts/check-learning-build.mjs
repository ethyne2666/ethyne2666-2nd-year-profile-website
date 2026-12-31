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
  assert.ok(html.includes('src="/ethyne-mark.png"'), `Ethyne logo missing: ${url}`);
  assert.ok(!html.includes("image-credits") && !html.includes("<summary>Menu"), `Removed element present: ${url}`);
  for (const [, asset] of html.matchAll(/(?:src|href)="(\/(?:logos|brand-logos|learning-art)\/[^"]+)"/g)) await access(path.join("dist", asset));
  assert.ok(!html.includes('ETHYNE · VISUAL NOTES'), `Unwanted artwork label: ${url}`);
  if (url.pathname.split("/").length > 2) {
    assert.ok(html.includes('class="learn-sidebar"') && html.includes('bindReadingNavigation'), `Document navigation missing: ${url}`);
    const targets = [...html.matchAll(/data-reading-target="([^"]+)"/g)].map(m => m[1]);
    for (const id of new Set(targets)) assert.ok(html.includes(`id="${id}"`), `Missing section ${id}: ${url}`);
  }
  for (const match of html.matchAll(/href="(\/(?:system-design|blog)(?:\/[^"#?]*)?)"/g)) {
    await access(path.join("dist", match[1].slice(1) + ".html"));
  }
}
await access("dist/index.html");
await access("dist/ads.txt");
await access("dist/robots.txt");
await access("dist/ethyne-mark.png");
await access("dist/reading-navigation.js");
await access("dist/theme.js");
await access("dist/ui.js");
for (const url of urls.filter(u => u.pathname !== "/")) {
  const html = await readFile(path.join("dist", url.pathname.slice(1) + ".html"), "utf8");
  assert.ok(html.includes("adsbygoogle.js?client=ca-pub-4677263162198463"), `AdSense script missing: ${url}`);
}
for (const name of ["privacy", "terms"]) assert.ok((await readFile(`dist/${name}.html`, "utf8")).includes("data-theme-toggle"), `Theme toggle missing: ${name}`);
console.log(`Validated ${urls.length - 1} static learning URLs, internal links and metadata.`);
