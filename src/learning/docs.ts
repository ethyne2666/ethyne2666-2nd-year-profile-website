export type DocLink = { label: string; href: string; logo: string };

const dev = (n: string) => `/logos/devicon/${n}-original.svg`;
const brand = (n: string) => `/brand-logos/${n}.svg`;
const doc = (label: string, href: string, logo: string): DocLink => ({ label, href, logo });

const java = doc("Java API", "https://docs.oracle.com/en/java/javase/21/docs/api/", dev("java"));
const spring = doc("Spring Boot", "https://docs.spring.io/spring-boot/", dev("spring"));
const springCore = doc("Spring Framework", "https://docs.spring.io/spring-framework/reference/index.html", dev("spring"));
const docker = doc("Docker Docs", "https://docs.docker.com/", dev("docker"));
const postgres = doc("PostgreSQL", "https://www.postgresql.org/docs/current/", dev("postgresql"));
const react = doc("React", "https://react.dev/learn", dev("react"));
const vite = doc("Vite", "https://vite.dev/guide/", dev("vercel"));
const vercel = doc("Vercel", "https://vercel.com/docs", dev("vercel"));
const github = doc("GitHub Actions", "https://docs.github.com/en/actions", dev("github"));
const css = doc("MDN CSS", "https://developer.mozilla.org/en-US/docs/Web/CSS", dev("css3"));
const kafka = doc("Apache Kafka", "https://kafka.apache.org/documentation/", brand("apachekafka"));
const rabbit = doc("RabbitMQ", "https://www.rabbitmq.com/docs", brand("rabbitmq"));
const redis = doc("Redis", "https://redis.io/docs/latest/", brand("redis"));

export const postDocs: Record<string, DocLink[]> = {
  "java-collections-guide": [java],
  "java-streams-explained": [java],
  "spring-boot-microservices": [spring, springCore, java, kafka],
  "docker-for-beginners": [docker, postgres],
  "dsa-arrays-hash-maps": [java],
  "system-design-fundamentals": [redis, postgres, kafka],
  "github-vercel-deployment": [github, vercel],
  "database-indexes-explained": [postgres],
  "message-queues-explained": [kafka, rabbit, spring],
  "react-state": [react],
  "responsive-layouts": [css],
  "vite-deployment": [vite, vercel, react],
};
export const libraryDocs: DocLink[] = [java, spring, docker, postgres, react, kafka, redis];
export const studyDocs: DocLink[] = [redis, postgres, kafka, docker];
