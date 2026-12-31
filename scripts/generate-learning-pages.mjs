import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer, loadEnv } from "vite";

const env = { ...loadEnv("production", process.cwd(), "VITE_"), ...process.env };
const slot = /^\d+$/.test(env.VITE_ADSENSE_LEARNING_SLOT ?? "") ? env.VITE_ADSENSE_LEARNING_SLOT : undefined;
const escape = value => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
const server = await createServer({ mode: "production", server: { middlewareMode: true }, appType: "custom", optimizeDeps: { noDiscovery: true, include: [] } });
try {
  const { SITE, UPDATED, studies, posts, pagePaths } = await server.ssrLoadModule("/src/learning/catalog.ts");
  const { postBody } = await server.ssrLoadModule("/src/learning/markdown.ts");
  const { StudyIndex, BlogIndex, StudyPage, BlogPage, LegalPage } = await server.ssrLoadModule("/src/learning/StaticPages.tsx");
  if (new Set(pagePaths).size !== pagePaths.length) throw new Error("Duplicate learning URL");
  const pages = [
    { path: "/system-design", title: "System Design Case Studies", description: "Explore core system design concepts with architecture, capacity estimates, UML and entity models.", component: StudyIndex, props: { slot } },
    { path: "/blog", title: "Technical Blog", description: "Practical engineering articles on Java, Spring Boot, system design, databases and deployment.", component: BlogIndex, props: { slot } },
    ...studies.map(item => ({ path: item.path, title: item.title, description: item.description, component: StudyPage, props: { item, slot }, article: true })),
    ...posts.map(item => ({ path: item.path, title: item.title, description: item.summary, component: BlogPage, props: { item, slot }, article: true, post: item })),
  ];
  for (const page of pages) {
    const canonical = SITE + page.path;
    const title = page.title + " | Ethyne";
    const area = page.path.startsWith("/blog") ? { name: "Blog", path: "/blog" } : { name: "System designs", path: "/system-design" };
    const author = { "@type": "Person", name: "Charan Kumar", url: SITE };
    const graph = [page.article ? {
      "@type": page.post ? "BlogPosting" : "TechArticle", headline: page.title, description: page.description,
      mainEntityOfPage: canonical, image: SITE + "/learning-art/ethyne-social.png", dateModified: UPDATED,
      inLanguage: "en", author, publisher: author,
    } : { "@type": "CollectionPage", name: page.title, description: page.description, url: canonical }, {
      "@type": "BreadcrumbList",
      itemListElement: [{ name: "Home", path: "/" }, area, ...(page.article ? [{ name: page.title, path: page.path }] : [])]
        .map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: SITE + c.path })),
    }];
    const faq = page.post ? postBody(page.post.slug).faq : [];
    if (faq.length) graph.push({ "@type": "FAQPage", mainEntity: faq.map(f => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) });
    const schema = { "@context": "https://schema.org", "@graph": graph };
    const body = renderToStaticMarkup(React.createElement(page.component, page.props));
    const ads = '<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4677263162198463" crossorigin="anonymous"></script>';
    const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><script src="/theme.js"></script><script src="/ui.js" defer></script>
<title>${escape(title)}</title><meta name="description" content="${escape(page.description)}">
<link rel="canonical" href="${escape(canonical)}"><meta name="robots" content="index,follow,max-image-preview:large"><link rel="icon" href="/ethyne-mark.png"><link rel="stylesheet" href="/ethyne-visual.css"><link rel="stylesheet" href="/learning-hub.css">
<meta property="og:type" content="${page.article ? "article" : "website"}">
<meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(page.description)}">
<meta property="og:url" content="${escape(canonical)}"><meta property="og:image" content="${SITE}/learning-art/ethyne-social.png">
<meta property="og:image:alt" content="Ethyne engineering notes and designs"><meta name="twitter:card" content="summary_large_image"><meta property="og:site_name" content="Ethyne">
<script type="application/ld+json">${JSON.stringify(schema).replaceAll("<", "\\u003c")}</script>${ads}
${page.article ? '<script type="module">import { bindReadingNavigation, bindCopyButtons } from "/reading-navigation.js"; bindReadingNavigation(); bindCopyButtons();</script>' : ""}
</head><body>${body}</body></html>`;
    const file = path.join("dist", page.path.slice(1) + ".html");
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, html, "utf8");
  }
  for (const name of ["privacy", "terms"]) {
    const source = await readFile(`public/${name}.html`, "utf8");
    const content = source.match(/<main>([\s\S]*)<\/main>/)[1].replace(/<(nav|footer)>[\s\S]*?<\/\1>/g, "");
    const title = source.match(/<title>(.*?)<\/title>/)[1];
    const body = renderToStaticMarkup(React.createElement(LegalPage, { html: content }));
    await writeFile(`dist/${name}.html`, `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><script src="/theme.js"></script><script src="/ui.js" defer></script>
<title>${title}</title><link rel="canonical" href="${SITE}/${name}.html"><link rel="stylesheet" href="/ethyne-visual.css"><link rel="stylesheet" href="/learning-hub.css">
</head><body>${body}</body></html>`, "utf8");
  }
  const urls = ["/", ...pagePaths].map(p => `  <url><loc>${escape(SITE + p)}</loc>${p === "/" ? "" : `<lastmod>${UPDATED}</lastmod>`}</url>`).join("\n");
  await writeFile("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
  console.log(`Generated ${pages.length} static learning pages and sitemap.xml.`);
} finally {
  await server.close();
}
