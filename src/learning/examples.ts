type Example = { title: string; language: string; code: string; reference: string; source: string };

// Small, original examples for the technical articles.
export const examples: Record<string, Example> = {
  "java-collections-guide": {
    title: "Count article visits with a map", language: "Java",
    code: `Map<String, Integer> visits = new HashMap<>();
for (String slug : List.of("java", "docker", "java")) {
    visits.merge(slug, 1, Integer::sum);
}
// java = 2, docker = 1`,
    reference: "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/package-summary.html", source: "Java collections API",
  },
  "spring-boot-microservices": {
    title: "Model an order transition", language: "Java",
    code: `enum OrderState { PENDING, CONFIRMED, REJECTED }
record Order(UUID id, OrderState state) {
    Order confirm() {
        if (state != OrderState.PENDING) {
            throw new IllegalStateException("Order is not pending");
        }
        return new Order(id, OrderState.CONFIRMED);
    }
}`,
    reference: "https://spring.io/projects/spring-boot", source: "Spring Boot documentation",
  },
  "docker-for-beginners": {
    title: "Build a Java runtime image", language: "Dockerfile",
    code: `FROM eclipse-temurin:21-jre
WORKDIR /app
COPY target/app.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]`,
    reference: "https://docs.docker.com/get-started/", source: "Docker getting started",
  },
  "dsa-arrays-hash-maps": {
    title: "Two-sum with a lookup map", language: "Java",
    code: `static int[] twoSum(int[] values, int target) {
    Map<Integer, Integer> seen = new HashMap<>();
    for (int i = 0; i < values.length; i++) {
        Integer j = seen.get(target - values[i]);
        if (j != null) return new int[] { j, i };
        seen.put(values[i], i);
    }
    return new int[0];
}`,
    reference: "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/HashMap.html", source: "HashMap API",
  },
  "java-streams-explained": {
    title: "Count positive values", language: "Java",
    code: `List<Integer> values = List.of(-2, 3, 5, 0);
long count = values.stream()
    .filter(n -> n > 0)
    .count(); // 2`,
    reference: "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Stream.html", source: "Stream API",
  },
  "system-design-fundamentals": {
    title: "Estimate a peak request rate", language: "Calculation",
    code: `Daily requests = 1,000,000 users × 20 requests = 20,000,000
Average rate   = 20,000,000 / 86,400 ≈ 231.5 requests/s
Peak rate      = 231.5 × 5 ≈ 1,157 requests/s`,
    reference: "/system-design", source: "System design case studies",
  },
  "github-vercel-deployment": {
    title: "Check a production build locally", language: "Shell",
    code: `npm ci
npm run build
npm run preview`,
    reference: "https://vite.dev/guide/static-deploy.html", source: "Vite static deployment guide",
  },
  "database-indexes-explained": {
    title: "Index a common order query", language: "SQL",
    code: `CREATE INDEX orders_customer_date_idx
ON orders (customer_id, created_at);

EXPLAIN SELECT id, created_at FROM orders
WHERE customer_id = 42
ORDER BY created_at DESC LIMIT 20;`,
    reference: "https://www.postgresql.org/docs/current/indexes.html", source: "PostgreSQL indexes",
  },
  "message-queues-explained": {
    title: "Estimate worker capacity", language: "Calculation",
    code: `Arrival rate     = 1,000 messages/s
Worker throughput = 100 messages/s
Minimum workers  = 1,000 / 100 = 10
At 70% target load: ceil(1,000 / (100 × 0.7)) = 15 workers`,
    reference: "/system-design", source: "System design case studies",
  },
};
