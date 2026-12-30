import React from "react";
import { Box, Boxes, Database, Layers, Network, Server, Upload, Play, Search, ShoppingCart, Truck, UserRound, Radio, GitBranch, Workflow, FileCode, List, Hash, Filter, Monitor, Smartphone, Mail, Gauge, Clock, KeyRound, MessageSquare, Video, MapPin, TrendingUp, Globe, Image as ImageIcon, Lock, CircleHelp } from "lucide-react";

type Visual = { color: string; light: string; logo?: string; steps: [string, string, string]; mode?: "layers" | "orbit" | "pipeline" };
const tech = (name: string) => "/logos/devicon/" + name + "-original.svg";
const brand = (name: string) => "/brand-logos/" + name + ".svg";
const visuals: Record<string, Visual> = {
  "docker-for-beginners": { color: "#1769bb", light: "#e3f1ff", logo: tech("docker"), steps: ["Image", "Container", "Volume"] },
  "java-collections-guide": { color: "#ad491d", light: "#fff0de", logo: tech("java"), steps: ["Collection", "List", "Set"], mode: "layers" },
  "java-streams-explained": { color: "#ad491d", light: "#fff0de", logo: tech("java"), steps: ["Source", "Filter", "Result"] },
  "spring-boot-microservices": { color: "#347345", light: "#e5f5e7", logo: tech("spring"), steps: ["Client", "Service", "Database"] },
  "dsa-arrays-hash-maps": { color: "#6544a5", light: "#f0eaff", steps: ["Key", "Hash", "Bucket"], mode: "layers" },
  "system-design-fundamentals": { color: "#3955a4", light: "#e8edff", steps: ["Client", "Service", "Storage"], mode: "orbit" },
  "github-vercel-deployment": { color: "#405070", light: "#e8edf5", logo: tech("github"), steps: ["Commit", "Build", "Deploy"] },
  "database-indexes-explained": { color: "#245f99", light: "#e3efff", logo: tech("postgresql"), steps: ["Query", "Index", "Rows"], mode: "layers" },
  "message-queues-explained": { color: "#a45b16", light: "#fff0d6", steps: ["Producer", "Queue", "Consumer"] },
  "react-state": { color: "#146b85", light: "#def6ff", logo: tech("react"), steps: ["State", "Render", "View"], mode: "orbit" },
  "responsive-layouts": { color: "#6544a5", light: "#f0eaff", logo: tech("css3"), steps: ["Mobile", "Tablet", "Desktop"], mode: "layers" },
  "vite-deployment": { color: "#6544a5", light: "#f0eaff", logo: tech("vercel"), steps: ["Source", "Build", "Host"] },
  youtube: { color: "#bd2026", light: "#ffe8e6", logo: brand("youtube"), steps: ["Upload", "Encode", "Stream"] },
  zerodha: { color: "#1768bb", light: "#e2f1ff", logo: brand("zerodha"), steps: ["Order", "Exchange", "Price"] },
  flipkart: { color: "#3057b5", light: "#fff2bf", logo: brand("flipkart"), steps: ["Search", "Cart", "Order"] },
  whatsapp: { color: "#16794a", light: "#def7e8", logo: brand("whatsapp"), steps: ["Sender", "Delivery", "Recipient"] },
  uber: { color: "#303a4e", light: "#e9edf4", logo: brand("uber"), steps: ["Rider", "Match", "Driver"], mode: "orbit" },
  zomato: { color: "#b72237", light: "#ffe6eb", logo: brand("zomato"), steps: ["Order", "Kitchen", "Delivery"] },
  netflix: { color: "#b51d30", light: "#ffe3e5", logo: brand("netflix"), steps: ["Catalog", "CDN", "Player"] },
  instagram: { color: "#9b3485", light: "#fce5f5", logo: brand("instagram"), steps: ["Publish", "Feed", "Viewer"] },
  "url-shortener": { color: "#365eaa", light: "#e4edff", steps: ["Long URL", "Key", "Redirect"] },
  "rate-limiter": { color: "#a05c19", light: "#fff0d8", steps: ["Request", "Counter", "Decision"] },
  "consistent-hashing": { color: "#6841a4", light: "#f0eaff", steps: ["Key", "Hash ring", "Node"], mode: "orbit" },
  "unique-id-generator": { color: "#38659d", light: "#e4f0ff", steps: ["Time", "Worker", "ID"] },
  "chat-system": { color: "#22714e", light: "#e1f5e9", steps: ["Sender", "Gateway", "Reader"] },
  "notification-system": { color: "#a05c19", light: "#fff0d8", steps: ["Event", "Queue", "Delivery"] },
  "news-feed": { color: "#6841a4", light: "#f0eaff", steps: ["Publish", "Rank", "Feed"] },
  "web-crawler": { color: "#176c80", light: "#def5fa", steps: ["Frontier", "Fetch", "Index"] },
  library: { color: "#3955a4", light: "#e8edff", steps: ["Requirements", "Architecture", "Capacity"], mode: "orbit" },
};
const fallback: Visual = { color: "#3955a4", light: "#e8edff", steps: ["Input", "Process", "Output"] };
const symbols: Record<string, typeof Box> = {
  Image: ImageIcon, Container: Box, Volume: Database, Collection: Boxes, List, Set: Layers,
  Source: FileCode, Filter, Result: List, Client: Monitor, Service: Server, Database,
  Key: KeyRound, Hash, Bucket: Boxes, Storage: Database, Commit: GitBranch, Build: Workflow,
  Deploy: Globe, Query: Search, Index: Layers, Rows: Database, Producer: Radio, Queue: List,
  Consumer: Server, State: Database, Render: Workflow, View: Monitor, Mobile: Smartphone,
  Tablet: Smartphone, Desktop: Monitor, Host: Globe, Upload, Encode: Workflow, Stream: Play,
  Order: ShoppingCart, Exchange: TrendingUp, Price: TrendingUp, Search, Cart: ShoppingCart,
  Sender: UserRound, Delivery: Truck, Recipient: UserRound, Rider: MapPin, Match: Network,
  Driver: Truck, Kitchen: Box, Catalog: List, CDN: Globe, Player: Play, Publish: Upload,
  Feed: List, Viewer: UserRound, Redirect: Workflow, Request: Radio, Counter: Gauge,
  Decision: GitBranch, "Long URL": Globe, "Hash ring": Network, Node: Server, Time: Clock,
  Worker: Server, ID: KeyRound, Gateway: Network, Reader: UserRound, Event: Radio,
  Rank: TrendingUp, Frontier: List, Fetch: Globe, Requirements: List, Architecture: Network,
  Capacity: Gauge, Input: Upload, Process: Workflow, Output: Play,
};

function Motif({ mode, topic }: { mode?: Visual["mode"]; topic: string }) {
  if (topic === "docker-for-beginners") return <g fill="none" stroke="currentColor" strokeWidth="1.6" opacity=".38">
    {[0, 1, 2].map(i => <g key={i} transform={`translate(36 ${24 + i * 11})`}>
      <path d="M0 19 42 0 84 16 42 35Z M0 19v13l42 16 42-19V16 M42 35v13" fill="#fff" />
      <path d="m12 15 42 16m-30-22 42 16m-30-21 42 16M12 24v12m12-7v12m12-7v12" />
    </g>)}
  </g>;
  if (topic === "database-indexes-explained" || mode === "layers") return <g fill="none" stroke="currentColor" strokeWidth="2" opacity=".35">
    <path d="M55 35 105 16l50 19-50 19Z M55 47l50 19 50-19 M55 59l50 19 50-19" />
    <path d="M165 37h44m-33 10h44m-33 10h44" />
  </g>;
  if (mode === "orbit") return <g fill="none" stroke="currentColor" strokeWidth="1.8" opacity=".35">
    <ellipse cx="130" cy="47" rx="62" ry="24" transform="rotate(-14 130 47)" />
    <ellipse cx="130" cy="47" rx="62" ry="24" transform="rotate(25 130 47)" />
    <circle cx="130" cy="47" r="7" fill="currentColor" />
  </g>;
  return <g fill="none" stroke="currentColor" strokeWidth="1.8" opacity=".35">
    <path d="M40 55h38l16-25h30l18 25h40l17-34h24" />
    {[40, 78, 94, 124, 142, 182, 199, 223].map((x, i) => <circle key={x} cx={x} cy={[55, 55, 30, 30, 55, 55, 21, 21][i]} r="3.5" fill="#fff" />)}
  </g>;
}

export function TopicArtwork({ topic, compact = false }: { topic: string; compact?: boolean }) {
  const v = visuals[topic] ?? fallback;
  const positions = v.mode === "layers" ? [[94, 74], [211, 125], [328, 176]]
    : v.mode === "orbit" ? [[80, 136], [215, 68], [350, 136]]
    : [[52, 135], [215, 135], [378, 135]];
  return <div className={"ethyne-art" + (compact ? " ethyne-art-compact" : "")} style={{ backgroundColor: v.light, color: v.color }}
    aria-hidden={compact ? true : undefined} role={compact ? undefined : "img"} aria-label={compact ? undefined : `Conceptual flow: ${v.steps.join(" to ")}`}>
    <svg viewBox="0 0 500 290" preserveAspectRatio="xMidYMid meet">
      <g fill="currentColor" opacity=".16">{Array.from({ length: 40 }, (_, i) => <circle key={i} cx={20 + (i % 10) * 51} cy={20 + Math.floor(i / 10) * 75} r="2" />)}</g>
      <Motif mode={v.mode} topic={topic} />
      <path d="M24 250h452" stroke="currentColor" strokeWidth="1" opacity=".2" />
      <text x="25" y="270" fontSize="10" fontWeight="700" letterSpacing="1.8" fill="currentColor" opacity=".75">ETHYNE · VISUAL NOTES</text>
      <path d={v.mode === "orbit" ? "M 110 155 Q 250 20 385 155" : v.mode === "layers" ? "M 120 95 L 240 146 L 350 197" : "M 78 158 H 416"} fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="5 5" opacity=".7" />
      {positions.map(([x, y], i) => { const Icon = symbols[v.steps[i]] ?? CircleHelp; return <g key={i}>
        <rect x={x - 34} y={y - 19} width="92" height="62" rx="13" fill="#fff" stroke="currentColor" strokeWidth="1.7" />
        <Icon x={x} y={y - 13} width="24" height="24" strokeWidth="1.8" />
        <text x={x + 12} y={y + 29} fill="#233047" textAnchor="middle" fontSize="11" fontWeight="700">{v.steps[i]}</text>
      </g>; })}
    </svg>
    {v.logo && <span className="ethyne-art-logo"><img src={v.logo} alt="" width="38" height="38" /></span>}
  </div>;
}

export function LearningHero({ topic, label, title, description, children }: {
  topic: string; label: React.ReactNode; title: string; description: string; children?: React.ReactNode;
}) {
  return <div className="ethyne-hero">
    <div className="ethyne-hero-copy"><div className="ethyne-eyebrow">{label}</div><h1>{title}</h1><p>{description}</p>{children}</div>
    <TopicArtwork topic={topic} />
  </div>;
}

export function LibraryPhoto() {
  return <figure className="ethyne-photo"><img src="/learning-art/datacenter.jpg" alt="Rows of equipment racks in a data center" width="900" height="600" />
    <figcaption>Data center · <a href="/image-credits.html">Image credits</a></figcaption></figure>;
}
