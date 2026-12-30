export type DiagramNode = {
  x: number;
  y: number;
  width: number;
  title: string;
  lines: string[];
};

export type ProjectDesign = {
  summary: string;
  requirements: string[];
  flow: string[];
  endpoints?: string[];
  architecture: { height: number; nodes: DiagramNode[]; edges: string[] };
  classes: { height: number; nodes: DiagramNode[]; edges: string[]; note: string };
  source: string;
};

export const projectDesigns: Record<string, ProjectDesign> = {
  "fitness-microservices": {
    summary: "The React client calls a Spring Cloud gateway. User, activity and AI services own separate data stores, with RabbitMQ carrying activity events to the AI service. Eureka supports discovery and the configuration server supplies shared configuration.",
    requirements: [
      "Register and retrieve user profiles, and validate users when recording activity.",
      "Create activities and retrieve the activity list or an individual activity.",
      "Store activity metrics such as duration, calories and additional metrics.",
      "Generate personalized recommendations with Gemini after activity events.",
      "Retrieve recommendations by user or activity.",
    ],
    flow: [
      "The client submits an activity through the gateway.",
      "Activity Service validates the user with User Service and stores the activity in MongoDB.",
      "An activity event reaches AI Service through RabbitMQ.",
      "AI Service calls Gemini and saves the recommendation in its MongoDB database.",
    ],
    endpoints: [
      "POST /api/users/register",
      "GET /api/users/{userId}",
      "POST /api/activities",
      "GET /api/activities",
      "GET /api/activities/{activityId}",
      "GET /api/recommendations/user/{userId}",
      "GET /api/recommendations/activity/{activityId}",
    ],
    architecture: {
      height: 500,
      nodes: [
        { x: 330, y: 15, width: 160, title: "React client", lines: [] },
        { x: 330, y: 85, width: 160, title: "API Gateway", lines: [] },
        { x: 35, y: 175, width: 160, title: "User Service", lines: [] },
        { x: 330, y: 175, width: 160, title: "Activity Service", lines: [] },
        { x: 625, y: 175, width: 160, title: "AI Service", lines: [] },
        { x: 35, y: 345, width: 160, title: "PostgreSQL", lines: [] },
        { x: 330, y: 345, width: 160, title: "Activity MongoDB", lines: [] },
        { x: 625, y: 345, width: 160, title: "AI MongoDB", lines: [] },
        { x: 495, y: 265, width: 120, title: "RabbitMQ", lines: [] },
        { x: 625, y: 435, width: 160, title: "Google Gemini", lines: [] },
      ],
      edges: [
        "M410 53 V85", "M410 123 V148 H115 V175", "M410 123 V175",
        "M410 148 H705 V175", "M115 213 V345", "M410 213 V345",
        "M745 213 V345", "M490 211 V244 H555 V265",
        "M615 284 H680 V213", "M785 194 H807 V454 H785",
      ],
    },
    classes: {
      height: 290,
      nodes: [
        { x: 15, y: 20, width: 270, title: "User", lines: ["id: String", "email: String", "firstName: String", "lastName: String", "createdAt: LocalDateTime", "updatedAt: LocalDateTime"] },
        { x: 315, y: 20, width: 270, title: "Activity", lines: ["id: String", "userId: String", "type: ActivityType", "duration: Integer", "caloriesBurned: Integer", "startTime: LocalDateTime", "additionalMetrics: Map", "createdAt / updatedAt"] },
        { x: 615, y: 20, width: 270, title: "Recommendation", lines: ["id: String", "activityId: String", "userId: String", "activityType: String", "recommendation: String", "improvements: List<String>", "suggestions: List<String>", "safety: List<String>", "createdAt: LocalDateTime"] },
      ],
      edges: ["M315 65 H285", "M615 84 H585"],
      note: "Activity.userId and Recommendation.activityId reference IDs across services. These are logical references, and the AI service keeps its own Activity representation.",
    },
    source: "https://github.com/ethyne2666/fitness_microservices",
  },
  "digital-banking": {
    summary: "The documented design separates account, transaction, payment, fraud analysis and notification responsibilities behind an API gateway. MySQL stores records, and Kafka is intended for event delivery.",
    requirements: [
      "Create accounts and retrieve account details and status.",
      "Track balances and account operations.",
      "Represent transfers and transaction status in a transaction service.",
      "Create payment orders and track payment status.",
      "Provide separate fraud-analysis and notification services in the architecture.",
    ],
    flow: [
      "A client calls the gateway to reach an account, transaction or payment service.",
      "Each service owns its domain records in MySQL.",
      "The proposed event flow sends service events through Kafka to fraud and notification consumers.",
      "The README lists cross-service workflows and Kafka integration as ongoing roadmap work.",
    ],
    architecture: {
      height: 400,
      nodes: [
        { x: 330, y: 15, width: 160, title: "Client", lines: [] },
        { x: 330, y: 85, width: 160, title: "API Gateway", lines: [] },
        { x: 35, y: 175, width: 160, title: "Account Service", lines: [] },
        { x: 330, y: 175, width: 160, title: "Transaction Service", lines: [] },
        { x: 625, y: 175, width: 160, title: "Payment Service", lines: [] },
        { x: 35, y: 315, width: 160, title: "MySQL", lines: [] },
        { x: 330, y: 265, width: 160, title: "Kafka events", lines: [] },
        { x: 225, y: 345, width: 180, title: "Fraud Service", lines: [] },
        { x: 445, y: 345, width: 185, title: "Notification Service", lines: [] },
        { x: 635, y: 315, width: 150, title: "Redis", lines: [] },
      ],
      edges: [
        "M410 53 V85", "M410 123 V148 H115 V175", "M410 123 V175",
        "M410 148 H705 V175", "M115 213 V315", "M380 213 V230 H145 V315", "M740 213 V235 H165 V315",
        "M195 210 H260 V245 H365 V265",
        "M410 213 V265", "M625 210 H555 V245 H455 V265",
        "M370 303 V323 H315 V345", "M450 303 V323 H535 V345",
        "M635 334 H620 V390 H315 V383",
      ],
    },
    classes: {
      height: 340,
      nodes: [
        { x: 15, y: 20, width: 270, title: "Account", lines: ["id: String", "accountNumber: String", "accountHolderName: String", "email / phone: String", "accountType: AccountType", "status: AccountStatus", "balance: BigDecimal", "dailyTransactionLimit: BigDecimal", "createdAt / updatedAt"] },
        { x: 315, y: 20, width: 270, title: "Transaction", lines: ["id: String", "senderAccountNumber: String", "receiverAccountNumber: String", "amount: BigDecimal", "type: TransactionType", "status: TransactionStatus", "description / failureReason", "referenceNumber: String", "createdAt / completedAt"] },
        { x: 615, y: 20, width: 270, title: "Payment", lines: ["id: String", "accountNumber: String", "razorpayOrderId: String", "razorpayPaymentId: String", "amount: BigDecimal", "currency: String", "status: PaymentStatus", "description / failureReason", "createdAt / updatedAt"] },
      ],
      edges: ["M315 72 H285", "M750 246 V315 H150 V246"],
      note: "Transaction sender/receiver and Payment account numbers identify accounts across service boundaries. Lines show logical references, without asserting database foreign keys.",
    },
    source: "https://github.com/ethyne2666/digital-banking-system",
  },
};
