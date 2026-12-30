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

export function TopicArtwork({ topic, compact = false }: { topic: string; compact?: boolean }) {
  const v = visuals[topic] ?? fallback;
  const Center = symbols[v.steps[1]] ?? CircleHelp;
  return <div className={"ethyne-art" + (compact ? " ethyne-art-compact" : "")} style={{ backgroundColor: v.light, color: v.color }}
    aria-hidden={compact ? true : undefined} role={compact ? undefined : "img"} aria-label={compact ? undefined : `Conceptual flow: ${v.steps.join(" to ")}`}>
    <svg viewBox="0 0 500 290" preserveAspectRatio="xMidYMid meet">
      <circle cx="440" cy="30" r="120" fill="currentColor" opacity=".08" />
      <circle cx="40" cy="270" r="100" fill="currentColor" opacity=".08" />
      <rect x="182" y="34" width="136" height="136" rx="34" fill="#fff" />
      {v.logo ? <image href={v.logo} x="208" y="60" width="84" height="84" />
        : <Center x={214} y={66} width="72" height="72" strokeWidth="1.5" />}
      <path d="M110 228H390" stroke="currentColor" strokeWidth="3" strokeDasharray="4 7" />
      {v.steps.map((step, i) => <g key={step}>
        <rect x={20 + i * 164} y="204" width="132" height="48" rx="24" fill="#fff" stroke="currentColor" strokeWidth="1.5" />
        <text x={86 + i * 164} y="234" fill="#1b2740" textAnchor="middle" fontSize="17" fontWeight="700">{step}</text>
      </g>)}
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
