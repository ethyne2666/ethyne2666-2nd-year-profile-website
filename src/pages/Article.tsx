import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { articles } from "@/lib/articles";
import NotFound from "./NotFound";

export default function Article() {
  const { slug } = useParams();
  const article = articles.find(item => item.slug === slug);
  useEffect(() => {
    const previous = document.title;
    if (article) document.title = article.title + " | Charan Kumar";
    window.scrollTo(0, 0);
    return () => { document.title = previous; };
  }, [article]);
  if (!article) return <NotFound />;
  return <main className="min-h-screen bg-neutral-950 px-5 py-12 text-white sm:px-8">
    <article className="mx-auto max-w-3xl">
      <Link to="/#blog" className="text-sm text-neutral-300 underline underline-offset-4">← Portfolio and blog</Link>
      <p className="mt-12 font-mono text-xs uppercase tracking-[.2em] text-neutral-400">{article.category}</p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl">{article.title}</h1>
      <p className="mt-5 text-lg leading-8 text-neutral-300">{article.summary}</p>
      {article.sections.map(section => <section key={section.heading} className="mt-9">
        <h2 className="text-2xl font-semibold">{section.heading}</h2>
        <p className="mt-3 leading-8 text-neutral-300">{section.text}</p>
      </section>)}
      <footer className="mt-12 flex flex-wrap gap-5 border-t border-neutral-700 pt-6 text-sm text-neutral-300">
        <a href="/privacy.html">Privacy Policy</a><a href="/terms.html">Terms of Use</a>
      </footer>
    </article>
  </main>;
}
