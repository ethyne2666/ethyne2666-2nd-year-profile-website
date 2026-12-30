import { ArrowUpRight, Award, BookOpen, Code2, GraduationCap } from "lucide-react";

const LINKEDIN_PROFILE = "https://www.linkedin.com/in/charan-kumar-ab5568311";
const LINKEDIN_PUBLICATIONS = "https://www.linkedin.com/in/charan-kumar-ab5568311/details/publications/";
const LINKEDIN_CERTIFICATIONS = "https://www.linkedin.com/in/charan-kumar-ab5568311/details/certifications/";
const MEDIUM_PROFILE = "https://medium.com/@temporary2666";

const articles = [
  {
    title: "Understanding JWT Authentication",
    subtitle: "A beginner’s guide to access and refresh tokens",
    href: "https://medium.com/@temporary2666/understanding-jwt-authentication-a-beginners-guide-to-access-and-refresh-tokens-cc937d0cf18b",
    linkLabel: "Read on Medium",
  },
  {
    title: "Queues in Production",
    subtitle: "ActiveMQ, RabbitMQ, Kafka, BullMQ, Redis Queue, and Amazon SQS",
    href: LINKEDIN_PUBLICATIONS,
    linkLabel: "View publication",
  },
  {
    title: "More articles by Charan",
    subtitle: "Browse my Medium profile for the rest of my technical writing",
    href: MEDIUM_PROFILE,
    linkLabel: "Visit Medium profile",
  },
];

const certifications = [
  { name: "Introduction to Generative AI", issuer: "Google Cloud Skills Boost" },
  { name: "Azure AI Essentials", issuer: "Microsoft" },
  { name: "Cyber Job Simulation", issuer: "Deloitte · Forage" },
  { name: "Controllers Job Simulation", issuer: "Goldman Sachs · Forage" },
];

const textLink = "inline-flex items-center gap-1.5 font-semibold text-blue-800 underline decoration-blue-800/40 underline-offset-4 hover:text-blue-950 hover:decoration-blue-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-800";

const AboutSection = () => (
  <section id="about" className="bg-white px-5 py-20 text-neutral-950 sm:px-8 sm:py-24">
    <div className="mx-auto max-w-6xl">
      <header className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
        <h2 className="text-4xl font-bold tracking-tight sm:text-6xl">About Me</h2>
        <p className="mt-4 text-base leading-7 text-neutral-700 sm:text-lg">
          Full-stack developer and computer engineering student building applications, backend services, and practical software projects.
        </p>
      </header>

      <div className="grid items-start gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
        <div>
          <div className="mb-6 flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-neutral-100">
              <GraduationCap className="h-5 w-5 text-neutral-800" />
            </span>
            <div>
              <p className="font-semibold text-neutral-950">B.Tech student</p>
              <p className="text-sm text-neutral-700">IIIT Kalyani · 2024–2028</p>
            </div>
          </div>
          <div className="space-y-5 text-base leading-8 text-neutral-800 sm:text-lg">
            <p>
              I’m a full-stack developer and B.Tech student at <strong>IIIT Kalyani</strong>. I build web applications with the <strong>MERN stack</strong> and <strong>Spring Boot</strong>, with an interest in backend development, APIs, authentication, and microservices.
            </p>
            <p>
              My projects include real-time messaging, job search, price tracking, and an AI-powered fitness platform built with Spring Boot microservices. I’m also learning about <strong>AI and machine learning</strong>, including LLM tools and how they can be used in practical software.
            </p>
            <p>
              Through <strong>Ethyne</strong>, I explain computer science and software topics such as Core Java, DSA, system design, Docker, AI tools, OpenClaw, and Ollama. My goal is to make technical ideas easier to understand and apply.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {["Spring Boot", "MERN Stack", "Backend APIs", "Microservices", "Docker", "AI / ML", "System Design"].map(skill =>
              <span key={skill} className="rounded-full bg-neutral-100 px-3 py-1.5 text-sm font-medium text-neutral-800">{skill}</span>
            )}
          </div>
          <a href={LINKEDIN_PROFILE} target="_blank" rel="noreferrer" className={`mt-6 ${textLink}`}>
            View my LinkedIn profile <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="space-y-8">
          <section aria-labelledby="about-articles-heading">
            <div className="mb-4 flex items-center gap-3">
              <BookOpen className="h-5 w-5 flex-none text-neutral-700" />
              <h3 id="about-articles-heading" className="text-xl font-bold tracking-tight sm:text-2xl">Articles &amp; writing</h3>
            </div>
            <div className="divide-y divide-neutral-200 rounded-2xl border border-neutral-200 bg-white">
              {articles.map(article => <a key={article.title} href={article.href} target="_blank" rel="noreferrer"
                className="block rounded-xl px-5 py-4 transition hover:bg-neutral-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-800 sm:px-6 sm:py-5">
                <span className="block text-base font-semibold text-neutral-950 sm:text-lg">{article.title}</span>
                <span className="mt-1 block text-sm leading-6 text-neutral-700 sm:text-base">{article.subtitle}</span>
                <span className={`mt-2 text-sm ${textLink}`}>{article.linkLabel} <ArrowUpRight className="h-4 w-4" /></span>
              </a>)}
            </div>
          </section>

          <section aria-labelledby="about-certifications-heading">
            <div className="mb-4 flex items-center gap-3">
              <Award className="h-5 w-5 flex-none text-neutral-700" />
              <h3 id="about-certifications-heading" className="text-xl font-bold tracking-tight sm:text-2xl">Certifications &amp; learning</h3>
            </div>
            <ul className="divide-y divide-neutral-200 rounded-2xl border border-neutral-200 bg-white px-5 sm:px-6">
              {certifications.map(certification => <li key={certification.name} className="py-4">
                <span className="block font-semibold text-neutral-950">{certification.name}</span>
                <span className="mt-1 block text-sm leading-6 text-neutral-700">{certification.issuer}</span>
              </li>)}
            </ul>
            <a href={LINKEDIN_CERTIFICATIONS} target="_blank" rel="noreferrer" className={`mt-4 text-sm ${textLink}`}>
              View certifications on LinkedIn <ArrowUpRight className="h-4 w-4" />
            </a>
          </section>

          <a href="https://www.youtube.com/@charankumar-c1c" target="_blank" rel="noreferrer"
            className="flex items-center gap-4 rounded-2xl border border-neutral-200 bg-neutral-50 p-5 text-neutral-950 transition hover:bg-neutral-100">
            <Code2 className="h-5 w-5 flex-none text-neutral-700" />
            <span className="flex-1">
              <span className="block font-semibold">Ethyne</span>
              <span className="mt-1 block text-sm leading-6 text-neutral-700">Core Java · DSA · System Design · AI tools · Software development</span>
            </span>
            <ArrowUpRight className="h-4 w-4 flex-none text-neutral-700" />
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default AboutSection;
