export type Entity = { name: string; fields: string[] };
export type StudyPlan = {
  functional: string[];
  quality: string[];
  sizing: { users: number; actions: number; bytes: number; days: number; peak: number };
  entities: Entity[];
  relations: string[];
};

const entity = (name: string, fields: string): Entity => ({ name, fields: fields.split("|") });
const sizing = (users: number, actions: number, bytes: number, days = 365, peak = 5) => ({ users, actions, bytes, days, peak });

// Illustrative models and sizing assumptions for study, not measurements of these products.
export const STUDY_PLANS: Record<string, StudyPlan> = {
  youtube: {
    functional: ["Upload videos and track processing status.", "Generate playback renditions and stream adaptive segments.", "Search video metadata and browse recommendations.", "Post comments and view engagement counts."],
    quality: ["Playback should start quickly on varied connections.", "Keep uploads durable through processing retries.", "Scale media delivery independently from metadata requests."],
    sizing: sizing(10000000, 4, 50000000, 365, 4),
    entities: [entity("Video", "id: UUID|creatorId: UUID|title: String|status: VideoStatus"), entity("Rendition", "id: UUID|videoId: UUID|resolution: String|bitrate: Integer"), entity("Comment", "id: UUID|videoId: UUID|authorId: UUID|text: String")],
    relations: ["Video 1 → many Rendition", "Video 1 → many Comment"],
  },
  zerodha: {
    functional: ["Display current market prices and price history.", "Accept orders and show their lifecycle.", "Show holdings, positions and order history.", "Stream order status changes to the client."],
    quality: ["Keep market updates responsive during busy sessions.", "Persist order state consistently.", "Handle opening-bell traffic spikes."],
    sizing: sizing(1000000, 30, 600, 365, 10),
    entities: [entity("Instrument", "id: UUID|symbol: String|exchange: String"), entity("Order", "id: UUID|userId: UUID|instrumentId: UUID|quantity: Integer|status: OrderStatus"), entity("Position", "id: UUID|userId: UUID|instrumentId: UUID|quantity: Integer")],
    relations: ["Instrument 1 → many Order", "Instrument 1 → many Position"],
  },
  flipkart: {
    functional: ["Browse and search the product catalog.", "Maintain a shopping cart and check available stock.", "Create orders and track fulfillment.", "Record payment outcomes for an order."],
    quality: ["Keep catalog reads fast during sales.", "Prevent overselling under concurrent checkout.", "Recover order processing after transient failures."],
    sizing: sizing(2000000, 20, 1200, 365, 12),
    entities: [entity("Product", "id: UUID|name: String|price: Decimal|stock: Integer"), entity("CartItem", "cartId: UUID|productId: UUID|quantity: Integer"), entity("Order", "id: UUID|userId: UUID|total: Decimal|status: OrderStatus")],
    relations: ["Product 1 → many CartItem", "Cart → Order at checkout"],
  },
  whatsapp: {
    functional: ["Send and receive direct and group messages.", "Track delivery state for each recipient.", "Retrieve conversation history after reconnecting.", "Attach media to messages."],
    quality: ["Deliver online messages with low delay.", "Retain messages durably for offline delivery.", "Scale concurrent connections and group fan-out."],
    sizing: sizing(10000000, 40, 500, 90, 6),
    entities: [entity("Conversation", "id: UUID|type: DIRECT or GROUP|createdAt: Timestamp"), entity("Message", "id: UUID|conversationId: UUID|senderId: UUID|body: String"), entity("Delivery", "messageId: UUID|recipientId: UUID|status: DeliveryStatus")],
    relations: ["Conversation 1 → many Message", "Message 1 → many Delivery"],
  },
  uber: {
    functional: ["Receive rider trip requests and driver locations.", "Match a nearby available driver to a request.", "Track trip progress and estimated arrival.", "Record completed trips and fare details."],
    quality: ["Keep matching latency low in dense areas.", "Handle rapidly changing location updates.", "Maintain a consistent trip lifecycle."],
    sizing: sizing(500000, 12, 1000, 180, 5),
    entities: [entity("Driver", "id: UUID|availability: Status|location: GeoPoint"), entity("Trip", "id: UUID|riderId: UUID|driverId: UUID|status: TripStatus"), entity("Fare", "tripId: UUID|distance: Decimal|amount: Decimal")],
    relations: ["Driver 1 → many Trip over time", "Trip 1 → 1 Fare"],
  },
  zomato: {
    functional: ["Browse restaurants and menus.", "Place an order and track its preparation.", "Assign a delivery partner and show progress.", "Update customers as delivery status changes."],
    quality: ["Keep menu browsing responsive.", "Handle meal-time peaks without losing orders.", "Refresh delivery locations frequently."],
    sizing: sizing(800000, 8, 2000, 365, 8),
    entities: [entity("Restaurant", "id: UUID|name: String|location: GeoPoint"), entity("Order", "id: UUID|restaurantId: UUID|customerId: UUID|status: OrderStatus"), entity("Delivery", "id: UUID|orderId: UUID|partnerId: UUID|location: GeoPoint")],
    relations: ["Restaurant 1 → many Order", "Order 1 → 1 Delivery"],
  },
  netflix: {
    functional: ["Browse a catalog and personalized recommendations.", "Play video segments at a suitable quality.", "Save viewing progress across devices.", "Prepare encoded content for regional delivery."],
    quality: ["Minimize startup time and buffering.", "Serve media near viewers through edge delivery.", "Keep playback available during regional failures."],
    sizing: sizing(5000000, 3, 40000000, 365, 5),
    entities: [entity("Title", "id: UUID|name: String|duration: Integer"), entity("Asset", "id: UUID|titleId: UUID|quality: String|uri: String"), entity("WatchProgress", "profileId: UUID|titleId: UUID|position: Integer")],
    relations: ["Title 1 → many Asset", "Title 1 → many WatchProgress"],
  },
  instagram: {
    functional: ["Publish photos and videos with captions.", "Follow accounts and browse a feed.", "Like posts and add comments.", "Deliver media through edge caches."],
    quality: ["Keep feed reads responsive.", "Store media durably and serve it efficiently.", "Handle accounts with large follower counts."],
    sizing: sizing(5000000, 10, 500000, 180, 6),
    entities: [entity("Post", "id: UUID|authorId: UUID|caption: String|mediaId: UUID"), entity("Media", "id: UUID|uri: String|type: MediaType"), entity("Follow", "followerId: UUID|followeeId: UUID")],
    relations: ["Media 1 → many Post", "Follow connects two accounts"],
  },
  "url-shortener": {
    functional: ["Create a short link for a long URL.", "Resolve a short code to its destination.", "Store and retrieve link metadata."],
    quality: ["Keep redirects fast for popular links.", "Avoid duplicate short codes.", "Preserve mappings across service restarts."],
    sizing: sizing(1000000, 10, 600),
    entities: [entity("ShortLink", "code: String|destination: String|createdAt: Timestamp|expiresAt: Timestamp"), entity("LinkStats", "code: String|day: Date|clicks: Integer")],
    relations: ["ShortLink 1 → many LinkStats"],
  },
  "consistent-hashing": {
    functional: ["Map keys to storage nodes on a hash ring.", "Redistribute affected keys when membership changes.", "Support multiple virtual positions per node."],
    quality: ["Limit key movement when nodes change.", "Keep distribution reasonably balanced.", "Make lookup predictable as the ring grows."],
    sizing: sizing(100000, 100, 80, 30, 3),
    entities: [entity("Ring", "positions: SortedMap|replicas: Integer"), entity("VirtualNode", "position: Hash|nodeId: String"), entity("StorageNode", "id: String|capacity: Integer")],
    relations: ["Ring 1 → many VirtualNode", "StorageNode 1 → many VirtualNode"],
  },
  "unique-id-generator": {
    functional: ["Issue a unique ID for each request.", "Support multiple generator instances.", "Return IDs in a compact representation."],
    quality: ["Avoid duplicate IDs across instances.", "Keep generation latency low.", "Define behavior when clocks move backward."],
    sizing: sizing(1000000, 50, 16, 30, 8),
    entities: [entity("Generator", "workerId: Integer|lastTimestamp: Long|sequence: Integer"), entity("GeneratedId", "timestamp: Long|workerId: Integer|sequence: Integer")],
    relations: ["Generator 1 → many GeneratedId"],
  },
  "chat-system": {
    functional: ["Send messages to conversations.", "Retrieve paginated history.", "Deliver pending messages when clients reconnect."],
    quality: ["Keep online delivery responsive.", "Preserve message order within a conversation.", "Scale concurrent client connections."],
    sizing: sizing(1000000, 40, 500, 90),
    entities: [entity("Conversation", "id: UUID|createdAt: Timestamp"), entity("Message", "id: UUID|conversationId: UUID|senderId: UUID|body: String"), entity("Membership", "conversationId: UUID|userId: UUID")],
    relations: ["Conversation 1 → many Message", "Conversation 1 → many Membership"],
  },
  "notification-system": {
    functional: ["Accept notification requests.", "Deliver through supported channels.", "Track delivery attempts and retry transient failures."],
    quality: ["Handle bursts without losing requests.", "Avoid duplicate deliveries on retries.", "Expose delivery status for diagnosis."],
    sizing: sizing(1000000, 5, 700, 30, 10),
    entities: [entity("Notification", "id: UUID|recipientId: UUID|channel: Channel|status: Status"), entity("DeliveryAttempt", "id: UUID|notificationId: UUID|attemptedAt: Timestamp|result: Status")],
    relations: ["Notification 1 → many DeliveryAttempt"],
  },
  "news-feed": {
    functional: ["Publish posts and follow authors.", "Build a paginated feed for each reader.", "Update feed entries when new posts arrive."],
    quality: ["Keep feed reads fast.", "Handle authors with large audiences.", "Allow brief delays in feed updates."],
    sizing: sizing(2000000, 20, 900, 90, 8),
    entities: [entity("Post", "id: UUID|authorId: UUID|body: String|createdAt: Timestamp"), entity("Follow", "followerId: UUID|authorId: UUID"), entity("FeedEntry", "readerId: UUID|postId: UUID|rank: Decimal")],
    relations: ["Post 1 → many FeedEntry", "Follow connects readers and authors"],
  },
  "web-crawler": {
    functional: ["Schedule pages for retrieval.", "Extract links and store page content.", "Deduplicate pages and schedule revisits."],
    quality: ["Respect site crawl policies and request pacing.", "Bound frontier growth and storage use.", "Resume work after worker failures."],
    sizing: sizing(100000, 20, 15000, 90, 3),
    entities: [entity("CrawlTask", "url: String|nextVisit: Timestamp|state: TaskState"), entity("Page", "id: UUID|url: String|contentHash: String|fetchedAt: Timestamp"), entity("Link", "sourcePageId: UUID|targetUrl: String")],
    relations: ["CrawlTask → Page", "Page 1 → many Link"],
  },
};

export const STUDY_FLOWS: Record<string, string[][]> = {
  youtube: [["Creator", "Upload service", "Object storage", "Encoding queue", "Encoding workers", "Media storage"], ["Viewer", "Playback API", "Metadata store"], ["Viewer", "CDN edge", "Media storage"]],
  zerodha: [["Trader", "Order API", "Order service", "Exchange adapter", "Exchange"], ["Market feed", "Price stream", "Trader"], ["Order service", "Order store", "Positions view"]],
  flipkart: [["Shopper", "Catalog API", "Search index"], ["Shopper", "Cart service", "Order service", "Inventory service"], ["Order service", "Fulfillment queue", "Delivery service"]],
  whatsapp: [["Sender", "Connection service", "Message service", "Message store"], ["Message service", "Delivery queue", "Recipient connection"], ["Recipient", "History service", "Message store"]],
  uber: [["Rider", "Trip service", "Matching service", "Location index", "Driver"], ["Driver", "Location service", "Location index"], ["Trip service", "Fare service", "Trip store"]],
  zomato: [["Customer", "Menu service", "Restaurant store"], ["Customer", "Order service", "Restaurant app"], ["Order service", "Delivery service", "Partner app"]],
  netflix: [["Viewer", "Catalog API", "Recommendation service"], ["Viewer", "Playback API", "CDN edge", "Media storage"], ["Encoding pipeline", "Media storage"], ["Viewer", "Progress service", "History store"]],
  instagram: [["Creator", "Media upload", "Object storage"], ["Creator", "Post service", "Post store", "Feed queue"], ["Reader", "Feed service", "Feed cache", "Post store"], ["Reader", "CDN edge", "Object storage"]],
  "url-shortener": [["Client", "Link API", "ID generator", "Link store"], ["Browser", "Redirect API", "Link cache", "Link store"]],
  "consistent-hashing": [["Key", "Hash function", "Ring lookup", "Storage node"], ["Membership change", "Ring metadata", "Virtual nodes"]],
  "unique-id-generator": [["Client", "ID service", "Generator worker", "ID response"]],
  "chat-system": [["Sender", "Chat service", "Message store"], ["Chat service", "Delivery queue", "Recipient"], ["Reader", "History API", "Message store"]],
  "notification-system": [["Producer", "Notification API", "Delivery queue", "Channel worker", "Delivery provider"], ["Channel worker", "Attempt store"]],
  "news-feed": [["Author", "Post service", "Post store", "Feed queue", "Feed worker"], ["Reader", "Feed API", "Feed cache", "Post store"]],
  "web-crawler": [["Seed URLs", "Frontier", "Fetch workers", "Page store"], ["Fetch workers", "Link extractor", "Frontier"]],
};
