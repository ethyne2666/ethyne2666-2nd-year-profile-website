import { Marked } from "marked";
import hljs from "highlight.js/lib/core";
import bash from "highlight.js/lib/languages/bash";
import css from "highlight.js/lib/languages/css";
import dockerfile from "highlight.js/lib/languages/dockerfile";
import java from "highlight.js/lib/languages/java";
import json from "highlight.js/lib/languages/json";
import sql from "highlight.js/lib/languages/sql";
import typescript from "highlight.js/lib/languages/typescript";
import xml from "highlight.js/lib/languages/xml";
import yaml from "highlight.js/lib/languages/yaml";

const languages = { bash, css, dockerfile, java, json, sql, typescript, xml, yaml };
for (const [name, language] of Object.entries(languages)) hljs.registerLanguage(name, language);

const alias: Record<string, string> = { tsx: "typescript", ts: "typescript", html: "xml" };
const labels: Record<string, string> = { bash: "Terminal", css: "CSS", dockerfile: "Dockerfile", java: "Java", json: "JSON", sql: "SQL", tsx: "React TSX", ts: "TypeScript", html: "HTML", yaml: "YAML", text: "Worked example" };
const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const marked = new Marked({
  renderer: {
    code({ text, lang = "text" }) {
      const name = alias[lang] ?? lang;
      const html = hljs.getLanguage(name) ? hljs.highlight(text, { language: name }).value : escape(text);
      return `<figure class="code-block"><figcaption><span>${labels[lang] ?? lang}</span><button type="button" data-copy>Copy</button></figcaption><pre tabindex="0"><code class="hljs">${html}</code></pre></figure>`;
    },
    table(token) {
      const cell = (tag: string, c: (typeof token.header)[number]) => `<${tag}>${this.parser.parseInline(c.tokens)}</${tag}>`;
      return `<div class="table-wrap"><table><thead><tr>${token.header.map(c => cell("th", c)).join("")}</tr></thead><tbody>${token.rows.map(r => `<tr>${r.map(c => cell("td", c)).join("")}</tr>`).join("")}</tbody></table></div>`;
    },
  },
});

const files = import.meta.glob("./posts/*.md", { query: "?raw", import: "default", eager: true }) as Record<string, string>;

export function postBody(slug: string) {
  const source = files[`./posts/${slug}.md`];
  if (!source) throw new Error("Missing article body: " + slug);
  const sections = source.split(/^## /m).slice(1).map(block => {
    const end = block.indexOf("\n");
    const heading = block.slice(0, end).trim();
    const body = block.slice(end + 1).trim();
    return { heading, id: heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""), body, html: marked.parse(body) as string };
  });
  const faq = (sections.find(s => s.heading === "FAQ")?.body ?? "").split(/^### /m).slice(1).map(q => {
    const [question, ...answer] = q.trim().split("\n");
    return { question, answer: answer.join(" ").replace(/`/g, "").trim() };
  });
  const words = source.split(/\s+/).length;
  return { sections, faq, words, minutes: Math.max(2, Math.round(words / 180)) };
}
