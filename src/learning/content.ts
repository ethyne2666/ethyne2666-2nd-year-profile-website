export type LearningSection = { heading: string; text: string };
export type LearningArticle = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  sections: LearningSection[];
};

const section = (heading: string, text: string): LearningSection => ({ heading, text });

// Original editorial notes. Add a unique slug and substantive sections to publish.
export const learningArticles: LearningArticle[] = [
  {
    slug: "java-collections-guide", title: "Java Collections Framework: List, Set and Map",
    category: "Java", summary: "Choose a Java collection by ordering, uniqueness and lookup needs, with practical examples.",
    sections: [
      section("Start with the access pattern", "A List preserves positional order and permits duplicates. A Set represents unique elements. A Map associates keys with values. Choose the interface that expresses the rules your feature needs before choosing an implementation."),
      section("ArrayList and linked lists", "ArrayList provides constant-time indexed access and usually good locality. Appending is amortized constant time. Inserting near the front shifts later elements. LinkedList supports constant-time insertion at a known node, but finding an index still takes linear time."),
      section("Hash-based collections", "HashMap and HashSet typically offer constant-time lookup when hashes distribute keys well. Equal keys must have equal hash codes. Avoid changing fields used for equality while a key is in a map."),
      section("Ordering and sorting", "LinkedHashMap preserves insertion order by default. TreeMap orders keys by a comparator or natural ordering and supports logarithmic lookups. Use a sorted structure when range queries matter."),
      section("Worked example", "To count visits per article, use Map<String, Integer> counts = new HashMap<>(); then counts.merge(slug, 1, Integer::sum). The map stores one count per slug. Sort the entries only when preparing a ranked display."),
    ],
  },
  {
    slug: "spring-boot-microservices", title: "Spring Boot Microservices: Architecture and Service Boundaries",
    category: "Spring Boot", summary: "Design a small Spring Boot service ecosystem with clear ownership, request flows and trade-offs.",
    sections: [
      section("Define the business boundary", "Start with a single deployable application when the domain is small. Split services when independent ownership, release cadence or scaling justifies network calls and operational overhead. An order service can own orders while an inventory service owns stock."),
      section("Follow an order", "The order service records a pending order, requests a stock reservation and moves the order to confirmed when the reservation succeeds. If stock is unavailable, mark the order rejected. Persist state transitions so the workflow can recover after restarts."),
      section("Synchronous and asynchronous calls", "A synchronous HTTP call gives an immediate result but couples response time to the downstream service. A queue can absorb bursts and decouple processing. Consumers should recognize duplicate events using a stable event identifier."),
      section("Data ownership", "Give each service ownership of its data and expose changes through a documented interface. Cross-service reporting can use a separate read model. Avoid requiring a distributed transaction for every business action."),
      section("Measure the system", "Track request latency, error rate and queue age. Load-test the busiest workflow, then scale the bottleneck. Keep a simple deployment and rollback process for each service."),
    ],
  },
  {
    slug: "docker-for-beginners", title: "Docker for Beginners: Images, Containers and Compose",
    category: "DevOps", summary: "Understand Docker images, container lifecycles, volumes and local multi-service development.",
    sections: [
      section("Images and containers", "An image is a layered template containing an application and its runtime. A container is a running instance of that image. Multiple containers can share the same image while keeping separate writable layers."),
      section("Build an image", "A Dockerfile describes the build steps. For a Java application, a multi-stage build can compile the project in one stage and copy the resulting application into a smaller runtime stage. Build with docker build -t portfolio-api ."),
      section("Run locally", "Use docker run --rm -p 8080:8080 portfolio-api to map the host port to the container port. The application must listen on the container interface and the expected port."),
      section("Persist data", "Container writable layers are disposable. Use a named volume for data that must survive container replacement. Plan backups and test restoration for persistent databases."),
      section("Compose a local stack", "Compose describes services and their relationships in YAML. Run docker compose up --build to start a local application and its dependencies. Use service names for communication within the Compose network."),
    ],
  },
  {
    slug: "dsa-arrays-hash-maps", title: "DSA Guide: Arrays and Hash Maps",
    category: "DSA", summary: "Compare common array and hash-map operations through counting and lookup problems.",
    sections: [
      section("Array fundamentals", "Arrays store indexed elements in contiguous storage. Reading an element by index is constant time. Scanning all elements takes linear time, and inserting at the beginning of a dynamic array shifts existing elements."),
      section("Hash-map lookup", "A hash map maps keys to values using a hash function. Average lookup is constant time under good distribution. Extra memory and collisions influence actual performance."),
      section("Two-sum reasoning", "For each number x, check whether target minus x is already in a map of earlier numbers. If so, return the two positions. Otherwise store x and its index. This trades linear extra space for expected linear time."),
      section("Check edge cases", "Test duplicate values, negative numbers and an empty input. Store indices after checking the complement so one element cannot match itself."),
    ],
  },
  {
    slug: "java-streams-explained", title: "Java Streams Explained with Practical Examples",
    category: "Java", summary: "Use filter, map, grouping and reductions while understanding laziness and execution.",
    sections: [
      section("A processing pipeline", "A stream reads from a source, applies intermediate operations and produces a result through a terminal operation. A filter selects elements and map transforms them. The source is not modified by these operations."),
      section("Filter and map", "For a list of orders, orders.stream().filter(Order::isComplete).map(Order::total).toList() produces totals for completed orders. The method references represent methods on your domain object."),
      section("Group results", "Collectors.groupingBy(Order::status) groups orders by status. Combine it with a downstream counting collector to obtain counts per status."),
      section("Avoid surprises", "Streams are consumed once. Avoid changing shared state in pipeline operations. Parallel streams have coordination costs and should be measured against a sequential version."),
    ],
  },
  {
    slug: "system-design-fundamentals", title: "System Design Fundamentals: From Requirements to Capacity",
    category: "System design", summary: "A repeatable system-design process covering requirements, traffic estimates, storage and trade-offs.",
    sections: [
      section("Clarify the scope", "Write down the actors and the operations they need. Separate required behavior from quality targets such as latency, availability and data retention. Identify what is outside the first version."),
      section("Estimate traffic", "For 1 million daily active users making 20 requests each, daily volume is 20 million requests. Divide by 86,400 seconds for about 231 requests per second on average. A 5 times peak assumption gives about 1,157 requests per second."),
      section("Estimate storage", "At 2 KB per record and 1 million records daily, raw growth is about 2 GB per day using decimal units. Multiply by retention and copies, then add space for indexes and operational overhead."),
      section("Draw the critical path", "Trace one write and one read through clients, services and storage. Introduce caches or queues where the workload benefits from them. State what happens when a dependency is slow or unavailable."),
      section("Validate assumptions", "Measure realistic request sizes and peak traffic. Revisit the design when the workload changes. Explore the individual case studies for domain-specific models and calculations."),
    ],
  },
  {
    slug: "github-vercel-deployment", title: "Deploy a Vite Website to Vercel from GitHub",
    category: "Deployment", summary: "A practical deployment workflow for a React and Vite site with preview builds and custom domains.",
    sections: [
      section("Prepare the project", "Install dependencies with npm ci and run npm run build. Vite normally writes the production output to dist. Check the preview locally with npm run preview."),
      section("Connect a repository", "Import the GitHub repository into Vercel. Choose the Vite preset, set the build command to npm run build and the output directory to dist. Confirm the project root matches the application folder."),
      section("Review a preview", "Push a feature branch and inspect the preview deployment. Test direct links, refresh nested routes and check mobile layouts before merging."),
      section("Connect a domain", "Add your domain in the Vercel project settings and follow the DNS values shown for that project at your domain provider. Verify both the preferred domain and redirects after DNS updates."),
    ],
  },
  {
    slug: "database-indexes-explained", title: "Database Indexes Explained: Reads, Writes and Trade-offs",
    category: "Databases", summary: "Understand how indexes speed up queries and when their storage and write costs matter.",
    sections: [
      section("Why an index helps", "An index stores an ordered or otherwise searchable representation of selected columns. A database can use it to find matching rows without scanning every row."),
      section("Choose columns from queries", "For queries filtering orders by customer and date, a composite index on customer_id and created_at may help. Column order matters for the predicates and ordering your application uses."),
      section("Inspect the plan", "Use the database's query-plan tool to compare estimated and actual rows where supported. A full scan can be faster when most rows match. Test with representative data."),
      section("Account for write costs", "Each insert or update may also update indexes. Indexes consume storage and maintenance time. Remove redundant indexes after measuring the workload."),
    ],
  },
  {
    slug: "message-queues-explained", title: "Message Queues Explained: Producers, Consumers and Retries",
    category: "System design", summary: "Learn how queues absorb bursts and how consumers handle retries and duplicate messages.",
    sections: [
      section("Decouple work", "A producer publishes a message describing work and a consumer processes it later. For example, an order service can publish an order-created event while a separate worker prepares a receipt."),
      section("Understand delivery", "Many queue systems can deliver a message more than once. Store a stable message identifier or use an idempotent operation so repeated delivery does not duplicate the business effect."),
      section("Handle failures", "Retry transient failures with increasing delays and a bounded attempt count. Move repeatedly failing messages to a separate review path. Monitor the age of the oldest pending message."),
      section("Plan capacity", "If 1,000 messages arrive each second and one worker handles 100 per second, ten workers only match the average arrival rate. Add headroom for bursts and measure the actual processing rate."),
    ],
  },
];
