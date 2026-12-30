import { ArrowUpRight, Play, Youtube } from "lucide-react";
import logo from "@/assets/ethyne-logo.png";
import { ethyneVideos } from "@/lib/ethyneVideos";

export default function EthyneSection() {
  return <section id="ethyne" className="bg-neutral-50 px-5 py-20 text-neutral-950 sm:px-8 sm:py-24">
    <div className="mx-auto max-w-6xl">
      <header className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <img src={logo} alt="Ethyne logo" className="h-16 w-16 rounded-2xl border border-neutral-200 bg-white object-contain p-1 sm:h-20 sm:w-20" />
          <div>
            <p className="font-mono text-xs uppercase tracking-[.2em] text-neutral-500">YouTube channel</p>
            <h2 className="mt-1 text-4xl font-bold tracking-tight sm:text-6xl">Ethyne</h2>
          </div>
        </div>
        <a href="https://www.youtube.com/@CharanKumar-c1c/videos" target="_blank" rel="noreferrer" className="inline-flex w-fit items-center gap-2 rounded-xl bg-neutral-950 px-5 py-3 text-sm font-medium text-white hover:bg-neutral-700">
          <Youtube className="h-4 w-4" /> View channel <ArrowUpRight className="h-4 w-4" />
        </a>
      </header>
      <div className="mb-5 border-t border-neutral-200 pt-6">
        <h3 className="text-2xl font-semibold tracking-tight">Latest videos</h3>
        <p className="mt-1 text-sm text-neutral-600">Recent uploads on Ethyne. Open any video on YouTube.</p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {ethyneVideos.map(video => <a key={video.id} href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noreferrer" className="group overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
          <div className="relative aspect-video overflow-hidden bg-neutral-200">
            <img src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`} alt="" loading="lazy" className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]" onError={event => { event.currentTarget.onerror = null; event.currentTarget.src = logo; event.currentTarget.className = "h-full w-full object-contain p-5"; }} />
            <img src={logo} alt="" className="absolute left-3 top-3 h-10 w-10 rounded-lg border border-white bg-white object-contain p-0.5 shadow" />
            <span className="absolute inset-0 flex items-center justify-center"><span className="rounded-full bg-white/95 p-3 text-neutral-950 shadow-lg"><Play className="h-5 w-5 fill-current" /></span></span>
          </div>
          <div className="p-5">
            <p className="mb-2 font-mono text-xs uppercase tracking-wider text-neutral-500">Ethyne · YouTube</p>
            <h4 className="font-semibold leading-6">{video.title}</h4>
            <span className="mt-3 inline-flex items-center gap-1 text-sm text-neutral-600">Watch video <ArrowUpRight className="h-4 w-4" /></span>
          </div>
        </a>)}
      </div>
      <div id="bitsfacts" className="mt-10 rounded-2xl border border-neutral-200 bg-white p-6">
        <h3 className="text-xl font-semibold">Bits&amp;Facts</h3>
        <p className="mt-2 text-sm text-neutral-600">Explore digital electronics lessons on the secondary channel.</p>
        <a href="https://www.youtube.com/@charankumar_2666" target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-2 text-sm font-medium underline underline-offset-4">Visit Bits&amp;Facts <ArrowUpRight className="h-4 w-4" /></a>
      </div>
    </div>
  </section>;
}
