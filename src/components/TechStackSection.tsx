import { useEffect, useRef, useState } from "react";
import "./TechStackSection.css";

type TechItem = { name: string; icon: string; featured?: boolean };
type Category = { title: string; description: string; items: TechItem[] };

const icon = (name: string) => `/logos/devicon/${name}-original.svg`;
const item = (name: string, logo: string, featured = false): TechItem => ({
  name, icon: icon(logo), featured,
});

const categories: Category[] = [
  {
    title: "Languages",
    description: "Programming languages, markup and styling",
    items: [
      item("Java", "java", true), item("TypeScript", "typescript"),
      item("JavaScript", "javascript"), item("C / C++", "cplusplus"),
      item("HTML5", "html5"), item("CSS3", "css3"), item("YAML", "yaml"),
    ],
  },
  {
    title: "Backend",
    description: "Services, APIs and server-side development",
    items: [
      item("Spring Boot", "spring", true), item("Node.js", "nodejs"),
      item("Express", "express"), item("Nginx", "nginx"),
      { name: "JWT", icon: "/logos/jwt.png" },
    ],
  },
  {
    title: "Frontend",
    description: "Interfaces and responsive web experiences",
    items: [
      item("React", "react"), item("Next.js", "nextjs"),
      item("Tailwind CSS", "tailwindcss"), item("TypeScript", "typescript"),
      item("CSS3", "css3"),
    ],
  },
  {
    title: "Databases",
    description: "Data storage and caching",
    items: [
      item("PostgreSQL", "postgresql"), item("MongoDB", "mongodb"),
      item("MySQL", "mysql"), item("Redis", "redis"),
    ],
  },
  {
    title: "DevOps & Tools",
    description: "Development, deployment and operations",
    items: [
      item("Docker", "docker"), { name: "AWS EC2", icon: "/logos/ec2.png" },
      item("Git", "git"), item("GitHub", "github"), item("Vercel", "vercel"),
      item("Linux", "linux"), item("Sentry", "sentry"), item("Postman", "postman"),
    ],
  },
];

function TechRibbon({ category, playing }: { category: Category; playing: boolean }) {
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const hovering = useRef(false);

  useEffect(() => {
    const frame = viewport.current;
    const rail = track.current;
    if (!frame || !rail || !playing) return;

    let width = 0;
    let viewportWidth = 0;
    let cards: { element: HTMLElement; center: number }[] = [];
    let phase = 0;
    let last = 0;
    let request = 0;
    let visible = true;

    const measure = () => {
      const groups = Array.from(rail.querySelectorAll<HTMLElement>(".tech-ribbon__group"));
      width = groups[0]?.offsetWidth || 0;
      viewportWidth = frame.clientWidth;
      cards = groups.flatMap((group, groupIndex) =>
        Array.from(group.querySelectorAll<HTMLElement>(".tech-ribbon__card")).map(element => ({
          element,
          center: groupIndex * width + element.offsetLeft + element.offsetWidth / 2,
        }))
      );
      if (width) phase %= width;
    };
    const resize = new ResizeObserver(measure);
    resize.observe(frame);
    if (rail.firstElementChild) resize.observe(rail.firstElementChild);
    const intersection = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    intersection.observe(frame);
    measure();

    const animate = (time: number) => {
      const delta = last ? Math.min(time - last, 50) : 0;
      last = time;
      if (width && visible) {
        if (!hovering.current) phase = (phase + delta * 0.025) % width;
        const shift = phase - width;
        rail.style.transform = `translate3d(${shift}px,0,0)`;
        for (const card of cards) {
          const x = card.center + shift;
          if (x < -100 || x > viewportWidth + 100) continue;
          const position = Math.max(-1, Math.min(1, (x / viewportWidth) * 2 - 1));
          const y = 16 * position * position;
          card.element.style.transform = `translateY(${y}px) rotate(${position * 5}deg)`;
        }
      }
      request = requestAnimationFrame(animate);
    };
    request = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(request);
      resize.disconnect();
      intersection.disconnect();
      rail.style.transform = "";
      for (const card of cards) card.element.style.transform = "";
    };
  }, [playing]);

  return (
    <section className="tech-category" aria-label={category.title}>
      <div className="tech-category__heading">
        <h3>{category.title}</h3>
        <p>{category.description}</p>
      </div>
      <div
        ref={viewport}
        className="tech-ribbon"
        data-motion={playing ? "on" : "off"}
        onPointerEnter={event => { if (event.pointerType === "mouse") hovering.current = true; }}
        onPointerLeave={() => { hovering.current = false; }}
      >
        <svg className="tech-ribbon__curve" viewBox="0 0 1000 140" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 83 Q500 20 1000 83" />
          <path d="M0 91 Q500 28 1000 91" />
        </svg>
        <div ref={track} className="tech-ribbon__track">
          {Array.from({ length: 4 }, (_, copy) => (
            <ul key={copy} className="tech-ribbon__group" aria-hidden={copy > 0 ? true : undefined}>
              {category.items.map(tech => (
                <li key={tech.name} className={`tech-ribbon__card${tech.featured ? " tech-ribbon__card--featured" : ""}`}>
                  <span className="tech-ribbon__logo"><img src={tech.icon} alt="" loading="lazy" /></span>
                  <span>{tech.name}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function TechStackSection() {
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(preference.matches);
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  return (
    <section id="tech-stack" className="bg-white px-5 py-20 text-neutral-950 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <header className="mx-auto mb-12 max-w-2xl text-center">
          <p className="font-mono text-xs uppercase tracking-[.24em] text-neutral-500">Tools of the trade</p>
          <h2 className="mt-3 text-4xl font-bold tracking-tight sm:text-6xl">Tech Stack</h2>
          <p className="mt-4 text-sm leading-6 text-neutral-600 sm:text-base">A selection of technologies I use to build and deliver software.</p>
          {!reducedMotion && <button type="button" onClick={() => setPaused(value => !value)} aria-pressed={paused} className="mt-5 rounded-full border border-neutral-300 px-4 py-2 text-xs font-medium text-neutral-700 transition hover:border-neutral-950 hover:text-neutral-950">
            {paused ? "Resume animation" : "Pause animation"}
          </button>}
        </header>
        <div className="space-y-10 sm:space-y-12">
          {categories.map(category => <TechRibbon key={category.title} category={category} playing={!paused && !reducedMotion} />)}
        </div>
      </div>
    </section>
  );
}
