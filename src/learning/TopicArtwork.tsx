import React from "react";
import { Box, Boxes, Database, Layers, Network, Server, Upload, Play, Search, ShoppingCart, Truck, UserRound, Radio, GitBranch, Workflow, FileCode, List, Hash, Filter, Monitor, Smartphone, Mail, Gauge, Clock, KeyRound, MessageSquare, Video, MapPin, TrendingUp, Globe, Image as ImageIcon, Lock, CircleHelp } from "lucide-react";

type Visual = { color: string; light: string; logo?: string; steps: [string, string, string] };
const tech = (name: string) => "/logos/devicon/" + name + "-original.svg";
const brand = (name: string) => "/brand-logos/" + name + ".svg";
const visuals: Record<string, Visual> = {
  "docker-for-beginners": { color: "#1769bb", light: "#e3f1ff", logo: tech("docker"), steps: ["Image", "Container", "Volume"] },
  "java-collections-guide": { color: "#ad491d", light: "#fff0de", logo: tech("java"), steps: ["Collection", "List", "Set"] },
  "java-streams-explained": { color: "#ad491d", light: "#fff0de", logo: tech("java"), steps: ["Source", "Filter", "Result"] },
  "spring-boot-microservices": { color: "#347345", light: "#e5f5e7", logo: tech("spring"), steps: ["Client", "Service", "Database"] },
  "dsa-arrays-hash-maps": { color: "#6544a5", light: "#f0eaff", steps: ["Key", "Hash", "Bucket"] },
  "system-design-fundamentals": { color: "#3955a4", light: "#e8edff", steps: ["Client", "Service", "Storage"] },
  "github-vercel-deployment": { color: "#405070", light: "#e8edf5", logo: tech("github"), steps: ["Commit", "Build", "Deploy"] },
  "database-indexes-explained": { color: "#245f99", light: "#e3efff", logo: tech("postgresql"), steps: ["Query", "Index", "Rows"] },
  "message-queues-explained": { color: "#a45b16", light: "#fff0d6", logo: brand("apachekafka"), steps: ["Producer", "Queue", "Consumer"] },
  "react-state": { color: "#146b85", light: "#def6ff", logo: tech("react"), steps: ["State", "Render", "View"] },
  "responsive-layouts": { color: "#6544a5", light: "#f0eaff", logo: tech("css3"), steps: ["Mobile", "Tablet", "Desktop"] },
  "vite-deployment": { color: "#6544a5", light: "#f0eaff", logo: tech("vercel"), steps: ["Source", "Build", "Host"] },
  youtube: { color: "#bd2026", light: "#ffe8e6", logo: brand("youtube"), steps: ["Upload", "Encode", "Stream"] },
  zerodha: { color: "#1768bb", light: "#e2f1ff", logo: brand("zerodha"), steps: ["Order", "Exchange", "Price"] },
  flipkart: { color: "#3057b5", light: "#fff2bf", logo: brand("flipkart"), steps: ["Search", "Cart", "Order"] },
  whatsapp: { color: "#16794a", light: "#def7e8", logo: brand("whatsapp"), steps: ["Sender", "Delivery", "Recipient"] },
  uber: { color: "#303a4e", light: "#e9edf4", logo: brand("uber"), steps: ["Rider", "Match", "Driver"] },
  zomato: { color: "#b72237", light: "#ffe6eb", logo: brand("zomato"), steps: ["Order", "Kitchen", "Delivery"] },
  netflix: { color: "#b51d30", light: "#ffe3e5", logo: brand("netflix"), steps: ["Catalog", "CDN", "Player"] },
  instagram: { color: "#9b3485", light: "#fce5f5", logo: brand("instagram"), steps: ["Publish", "Feed", "Viewer"] },
  "url-shortener": { color: "#365eaa", light: "#e4edff", steps: ["Long URL", "Key", "Redirect"] },
  "rate-limiter": { color: "#a05c19", light: "#fff0d8", logo: brand("redis"), steps: ["Request", "Counter", "Decision"] },
  "consistent-hashing": { color: "#6841a4", light: "#f0eaff", steps: ["Key", "Hash ring", "Node"] },
  "unique-id-generator": { color: "#38659d", light: "#e4f0ff", steps: ["Time", "Worker", "ID"] },
  "chat-system": { color: "#22714e", light: "#e1f5e9", steps: ["Sender", "Gateway", "Reader"] },
  "notification-system": { color: "#a05c19", light: "#fff0d8", steps: ["Event", "Queue", "Delivery"] },
  "news-feed": { color: "#6841a4", light: "#f0eaff", steps: ["Publish", "Rank", "Feed"] },
  "web-crawler": { color: "#176c80", light: "#def5fa", steps: ["Frontier", "Fetch", "Index"] },
  library: { color: "#3955a4", light: "#e8edff", steps: ["Requirements", "Architecture", "Capacity"] },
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

/** Abstract cover drawn from the topic name, with the real logo or an icon in the middle. */
export function TopicArtwork({ topic, compact = false }: { topic: string; compact?: boolean }) {
  const v = visuals[topic] ?? fallback;
  const Center = symbols[v.steps[1]] ?? CircleHelp;
  const seed = [...topic].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 9973, 7);
  const at = (step: number, range: number) => (seed * step) % range;
  return <div className={"ethyne-art" + (compact ? " ethyne-art-compact" : "")} style={{ backgroundColor: v.light, color: v.color }}
    aria-hidden={compact ? true : undefined} role={compact ? undefined : "img"} aria-label={compact ? undefined : `Abstract cover for ${v.steps.join(", ")}`}>
    <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice">
      <circle cx={40 + at(3, 90)} cy={30 + at(5, 60)} r={70 + at(7, 40)} fill="currentColor" opacity=".14" />
      <circle cx={300 + at(11, 90)} cy={190 + at(13, 60)} r={80 + at(17, 50)} fill="currentColor" opacity=".2" />
      <path d={`M0 ${150 + at(19, 60)}C90 ${60 + at(23, 90)} 180 ${250 - at(29, 70)} 400 ${60 + at(31, 80)}V260H0Z`} fill="currentColor" opacity=".12" />
      <g fill="none" stroke="currentColor" opacity=".45" strokeWidth="2">
        <ellipse cx="200" cy="130" rx="130" ry="58" transform={`rotate(${at(37, 60) - 30} 200 130)`} />
        <path d={`M${20 + at(41, 40)} ${40 + at(43, 30)}h50m-25-25v50`} />
        <rect x={310 + at(47, 30)} y={30 + at(53, 30)} width="34" height="34" rx="6" transform={`rotate(${at(59, 45)} 340 60)`} />
      </g>
      <g fill="currentColor" opacity=".5">{Array.from({ length: 20 }, (_, i) => <circle key={i} cx={24 + (i % 5) * 14} cy={190 + Math.floor(i / 5) * 14} r="2.2" />)}</g>
      <rect x="142" y="72" width="116" height="116" rx="30" fill="#fff" />
      {v.logo ? <image href={v.logo} x="164" y="94" width="72" height="72" />
        : <Center x={168} y={98} width="64" height="64" strokeWidth="1.6" />}
    </svg>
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
