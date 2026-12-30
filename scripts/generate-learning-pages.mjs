import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer, loadEnv } from "vite";

const env = { ...loadEnv("production", process.cwd(), "VITE_"), ...process.env };
const slot = /^\d+$/.test(env.VITE_ADSENSE_LEARNING_SLOT ?? "") ? env.VITE_ADSENSE_LEARNING_SLOT : undefined;
const escape = value => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
const server = await createServer({ mode: "production", server: { middlewareMode: true }, appType: "custom", optimizeDeps: { noDiscovery: true, include: [] } });
try {
  const { SITE, studies, posts, pagePaths } = await server.ssrLoadModule("/src/learning/catalog.ts");
  const { StudyIndex, BlogIndex, StudyPage, BlogPage } = await server.ssrLoadModule("/src/learning/StaticPages.tsx");
  if (new Set(pagePaths).size !== pagePaths.length) throw new Error("Duplicate learning URL");
  const pages = [
    { path: "/system-design", title: "System Design Case Studies", description: "Explore core system design concepts with architecture, capacity estimates, UML and entity models.", component: StudyIndex },
    { path: "/blog", title: "Technical Blog", description: "Practical engineering articles on Java, Spring Boot, system design, databases and deployment.", component: BlogIndex },
    ...studies.map(item => ({ path: item.path, title: item.title, description: item.description, component: StudyPage, props: { item, slot }, article: true })),
    ...posts.map(item => ({ path: item.path, title: item.title, description: item.summary, component: BlogPage, props: { item, slot }, article: true })),
  ];
  for (const page of pages) {
    const canonical = SITE + page.path;
    const title = page.title + " | Ethyne";
    const schema = page.article ? {
      "@context": "https://schema.org", "@type": "Article", headline: page.title,
      description: page.description, mainEntityOfPage: canonical,
      author: { "@type": "Person", name: "Charan Kumar", url: SITE },
    } : { "@context": "https://schema.org", "@type": "CollectionPage", name: page.title, url: canonical };
    const body = renderToStaticMarkup(React.createElement(page.component, page.props));
    const ads = slot && page.article ? '<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4677263162198463" crossorigin="anonymous"></script>' : "";
    const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)}</title><meta name="description" content="${escape(page.description)}">
<link rel="canonical" href="${escape(canonical)}"><link rel="stylesheet" href="/learning-hub.css"><link rel="stylesheet" href="/ethyne-visual.css">
<meta property="og:type" content="${page.article ? "article" : "website"}">
<meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(page.description)}">
<meta property="og:url" content="${escape(canonical)}"><meta property="og:image" content="${SITE}/learning-art/ethyne-social.png">
<meta property="og:image:alt" content="Ethyne engineering notes and designs"><meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(schema).replaceAll("<", "\\u003c")}</script>${ads}
${page.article ? '<script type="module">import { bindReadingNavigation } from "/reading-navigation.js"; bindReadingNavigation();</script>' : ""}
</head><body>${body}</body></html>`;
    const file = path.join("dist", page.path.slice(1) + ".html");
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, html, "utf8");
  }
  const urls = ["/", ...pagePaths].map(p => `  <url><loc>${escape(SITE + p)}</loc></url>`).join("\n");
  await writeFile("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
  console.log(`Generated ${pages.length} static learning pages and sitemap.xml.`);
} finally {
  await server.close();
}
