import { ArrowUpRight, Award, Trophy } from "lucide-react";

const achievements = [
  {
    title: "Maze Robot",
    event: "Enigma Robotics Competition",
    result: "4th place",
    image: "https://res.cloudinary.com/debzdkdon/image/upload/v1776012809/engima_xmk87p.jpg",
    description: "An autonomous maze-solving robot built with sensors and embedded C++ control logic to navigate turns and dead ends.",
    tags: ["Robotics", "Arduino", "C++"],
  },
  {
    title: "Daily Basis",
    event: "Status Code 2 · IIIT Kalyani",
    result: "Hackathon participation",
    image: "https://res.cloudinary.com/debzdkdon/image/upload/v1776012196/Screenshot_2026-04-12_221026_zdhvm9.png",
    description: "A team-built subscription web app developed with Django during the hackathon.",
    tags: ["Hackathon", "Django", "Python"],
    link: "https://github.com/ethyne2666/hackhathon",
  },
];

export default function AchievementsSection() {
  return <section id="achievements" className="bg-neutral-100 px-5 py-20 text-neutral-950 sm:px-8 sm:py-24">
    <div className="mx-auto max-w-6xl">
      <header className="mb-10">
        <p className="font-mono text-xs uppercase tracking-[.22em] text-neutral-500">Competitions & events</p>
        <h2 className="mt-3 text-4xl font-bold tracking-tight sm:text-6xl">Achievements & participation</h2>
        <p className="mt-4 max-w-xl text-neutral-600">Highlights from robotics competitions and collaborative hackathons.</p>
      </header>
      <div className="grid gap-6 md:grid-cols-2">
        {achievements.map(item => <article key={item.title} className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
          <div className="aspect-[16/8] overflow-hidden bg-neutral-200">
            <img src={item.image} alt={`${item.title} event preview`} loading="lazy" className="h-full w-full object-cover" />
          </div>
          <div className="p-6 sm:p-8">
            <span className="inline-flex items-center gap-2 rounded-full bg-neutral-950 px-3 py-1.5 text-xs font-medium text-white">{item.title === "Maze Robot" ? <Trophy className="h-3.5 w-3.5" /> : <Award className="h-3.5 w-3.5" />}{item.result}</span>
            <p className="mt-4 font-mono text-xs uppercase tracking-wider text-neutral-500">{item.event}</p>
            <h3 className="mt-2 text-2xl font-bold tracking-tight">{item.title}</h3>
            <p className="mt-3 leading-7 text-neutral-600">{item.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">{item.tags.map(tag => <span key={tag} className="rounded-full border border-neutral-200 px-3 py-1 text-xs text-neutral-600">{tag}</span>)}</div>
            {item.link && <a href={item.link} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-medium underline underline-offset-4">View repository <ArrowUpRight className="h-4 w-4" /></a>}
          </div>
        </article>)}
      </div>
    </div>
  </section>;
}
