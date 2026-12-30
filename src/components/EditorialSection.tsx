import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { articles } from "@/lib/articles";

export default function EditorialSection() {
  return <section id="blog" className="bg-neutral-950 px-5 py-20 text-white sm:px-8">
    <div className="mx-auto max-w-6xl">
      <p className="font-mono text-xs uppercase tracking-[.2em] text-neutral-400">Technical notes</p>
      <h2 className="mt-3 text-4xl font-bold tracking-tight sm:text-6xl">The blog</h2>
      <p className="mt-4 max-w-xl text-neutral-300">Practical notes on building software, from React components to deployment.</p>
      <div className="mt-9 grid gap-4 md:grid-cols-3">
        {articles.map(article => <Link key={article.slug} to={"/blog/" + article.slug} className="group rounded-2xl border border-neutral-700 bg-neutral-900 p-6 transition hover:border-neutral-400">
          <span className="font-mono text-xs uppercase tracking-wider text-neutral-400">{article.category}</span>
          <h3 className="mt-4 text-xl font-semibold">{article.title}</h3>
          <p className="mt-3 text-sm leading-6 text-neutral-300">{article.summary}</p>
          <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium">Read article <ArrowUpRight className="h-4 w-4" /></span>
        </Link>)}
      </div>
    </div>
  </section>;
}
