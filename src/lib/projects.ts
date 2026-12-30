export type Project = {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
  details: string;
  tags: string[];
  demoLink?: string | null;
  codeLink?: string | null;
};

export const projects: Project[] = [
  {
    id: "smarttax",
    title: "SmartTax",
    category: "FinTech · SaaS",
    image:
      "https://res.cloudinary.com/debzdkdon/image/upload/v1776012510/Screenshot_2026-04-12_221723_ybn7sb.png",
    description:
      "A tax management platform that helps users understand, calculate, and organize Indian tax information.",
    details:
      "SmartTax brings tax tools and reporting into one platform, with features for income tax, investments, crypto, and NRI scenarios. It includes tiered plans and tools for preparing structured tax documents.",
    tags: ["React", "TypeScript", "Node.js", "FinTech"],
    demoLink: "https://smart-tax-management.vercel.app/",
    codeLink: "https://github.com/ethyne2666/smartTax-management",
  },
  {
    id: "dealdrop",
    title: "DealDrop",
    category: "Web App · Automation",
    image:
      "https://res.cloudinary.com/debzdkdon/image/upload/v1776012197/Screenshot_2026-04-12_202957_or1epz.png",
    description:
      "A price tracking app that helps shoppers follow products and spot price changes.",
    details:
      "DealDrop tracks product prices and lets users set target prices or percentage-drop alerts. The project combines a React interface with backend price monitoring and notification features.",
    tags: ["Python", "React", "Web Scraping", "Automation"],
    demoLink: "https://price-tracker-dealdrop.vercel.app/",
    codeLink: "https://github.com/ethyne2666/Price-Tracker-AI-",
  },
  {
    id: "wechat",
    title: "We-Chat",
    category: "Messaging · Real Time",
    image:
      "https://res.cloudinary.com/debzdkdon/image/upload/v1776012196/Screenshot_2026-04-12_220809_bqi6p2.png",
    description:
      "A responsive messaging app with real-time conversations and account authentication.",
    details:
      "We-Chat uses WebSockets for live messaging and supports one-to-one and group conversations. The interface adapts to mobile screens, with JWT-based authentication.",
    tags: ["React", "Node.js", "WebSockets", "MongoDB"],
    demoLink: "https://we-chat-seven.vercel.app/login",
    codeLink: "https://github.com/ethyne2666/We-Chat",
  },
  {
    id: "fitness-microservices",
    title: "AI Fitness Microservices",
    category: "Spring Boot · Microservices",
    image:
      "/project-art/fitness.svg",
    description:
      "An AI-powered fitness app built with Spring Boot microservices and a React frontend.",
    details:
      "The system connects user, activity, and AI services through an API Gateway and Eureka service discovery. It uses centralized configuration, Keycloak authentication, RabbitMQ messaging, PostgreSQL, MongoDB, and Gemini-powered fitness recommendations.",
    tags: [
      "Spring Boot",
      "Spring Cloud",
      "React",
      "RabbitMQ",
      "Keycloak",
      "Gemini AI",
    ],
    demoLink: null,
    codeLink: "https://github.com/ethyne2666/fitness_microservices",
  },

  {
    id: "digital-banking",
    title: "Digital Banking System",
    category: "Spring Boot · Banking",
    image: "/project-art/banking.svg",
    description: "A Spring Boot banking backend exploring account, transaction and payment microservices.",
    details: "The project separates banking responsibilities into services behind an API gateway. Its documented design uses MySQL, Redis and Kafka, with cross-service integration on the roadmap.",
    tags: ["Java", "Spring Boot", "MySQL", "Redis", "Kafka", "Docker"],
    codeLink: "https://github.com/ethyne2666/digital-banking-system",
  },
];
