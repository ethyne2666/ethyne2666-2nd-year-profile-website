// Article metadata. Each body lives in ./posts/<slug>.md
export type LearningArticle = { slug: string; title: string; category: string; summary: string };

export const learningArticles: LearningArticle[] = [
  { slug: "java-collections-guide", title: "Java Collections Framework: List, Set and Map", category: "Java", summary: "Choose a Java collection by ordering, uniqueness and lookup needs, with practical examples." },
  { slug: "spring-boot-microservices", title: "Spring Boot Microservices: Architecture and Service Boundaries", category: "Spring Boot", summary: "Design a small Spring Boot service ecosystem with clear ownership, request flows and trade-offs." },
  { slug: "docker-for-beginners", title: "Docker for Beginners: Images, Containers and Compose", category: "DevOps", summary: "Understand Docker images, container lifecycles, volumes and local multi-service development." },
  { slug: "dsa-arrays-hash-maps", title: "DSA Guide: Arrays and Hash Maps", category: "DSA", summary: "Compare common array and hash-map operations through counting and lookup problems." },
  { slug: "java-streams-explained", title: "Java Streams Explained with Practical Examples", category: "Java", summary: "Use filter, map, grouping and reductions while understanding laziness and execution." },
  { slug: "system-design-fundamentals", title: "System Design Fundamentals: From Requirements to Capacity", category: "System design", summary: "A repeatable system-design process covering requirements, traffic estimates, storage and trade-offs." },
  { slug: "github-vercel-deployment", title: "Deploy a Vite Website to Vercel from GitHub", category: "Deployment", summary: "A practical deployment workflow for a React and Vite site with preview builds and custom domains." },
  { slug: "database-indexes-explained", title: "Database Indexes Explained: Reads, Writes and Trade-offs", category: "Databases", summary: "Understand how indexes speed up queries and when their storage and write costs matter." },
  { slug: "message-queues-explained", title: "Message Queues Explained: Producers, Consumers and Retries", category: "System design", summary: "Learn how queues absorb bursts and how consumers handle retries and duplicate messages." },
];
