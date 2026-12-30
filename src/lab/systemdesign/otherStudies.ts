import type { Calculation, DeepStudy, Model, Relation } from "./deepStudies";

const models = (...rows: string[]): Model[] => rows.map(row => {
  const [name, fields] = row.split(" ");
  return { name, fields: fields.split("|").map(field => field.replace("=", ": ")) };
});
const relations = (...rows: string[]): Relation[] => rows.map(row => {
  const [from, cardinality, to] = row.split(" ");
  return [from, cardinality, to];
});
const c = (label: string, formula: string, value: number, unit: string): Calculation => ({ label, formula, value, unit });
const p = (name: string, use: string, tradeoff: string) => ({ name, use, tradeoff });
const f = (name: string, steps: string, detail: string) => ({ name, steps: steps.split("|"), detail });
const volume = (label: string, daily: number, size: number, days: number, peak: number): Calculation[] => [
  c("Average " + label, `${daily.toLocaleString("en-US")} ÷ 86,400`, daily / 86400, "/s"),
  c("Peak " + label, `${daily.toLocaleString("en-US")} ÷ 86,400 × ${peak}`, daily / 86400 * peak, "/s"),
  c("Daily data", `${daily.toLocaleString("en-US")} × ${size.toLocaleString("en-US")} B`, daily * size / 1e12, "TB/day"),
  c("Retained data", `${daily.toLocaleString("en-US")} × ${size.toLocaleString("en-US")} B × ${days} days`, daily * size * days / 1e12, "TB"),
];

export const OTHER_STUDIES: Record<string, DeepStudy> = {
  "url-shortener": {
    assumptions: "Example service: 10 million new links/day, 100 redirects per link, 600 B per mapping, 365 days retention and 5× peak.",
    models: models("Link code=String|destination=String|createdAt=Timestamp|expiresAt=Timestamp", "Owner id=UUID|name=String", "LinkOwnership ownerId=UUID|code=String", "RedirectEvent id=UUID|code=String|time=Timestamp", "DailyCount code=String|day=Date|count=Long"),
    relations: relations("Owner 1→* LinkOwnership", "Link 1→* LinkOwnership", "Link 1→* RedirectEvent", "Link 1→* DailyCount"),
    calculations: [...volume("links", 1e7, 600, 365, 5), c("Redirect rate", "10 million × 100 ÷ 86,400", 1e7 * 100 / 86400, "redirects/s"), c("Seven-character space", "62⁷", 62 ** 7, "codes")],
    patterns: [p("Strategy", "Choose a code allocation method for a deployment.", "Allocation must avoid collisions."), p("Repository", "Keep link storage behind a lookup interface.", "Cache and database views must agree.")],
    workflows: [f("Create", "Client|Link API|Code allocator|Link store", "Persist the mapping before returning the short URL."), f("Redirect", "Browser|Redirect API|Link cache|Link store", "Resolve cache misses from the mapping store and record an aggregate event.")],
  },
  "consistent-hashing": {
    assumptions: "Example ring: 100 storage nodes, 200 virtual positions per node, 100 million keys and 64 B per position. Distribution is assumed uniform.",
    models: models("Ring id=UUID|version=Long", "StorageNode id=String|capacity=Long|state=NodeState", "VirtualNode position=Hash|nodeId=String", "KeyMapping keyHash=Hash|position=Hash", "MembershipChange id=UUID|ringVersion=Long|time=Timestamp"),
    relations: relations("Ring 1→* VirtualNode", "StorageNode 1→* VirtualNode", "VirtualNode 1→* KeyMapping", "Ring 1→* MembershipChange"),
    calculations: [c("Virtual positions", "100 × 200", 100 * 200, "positions"), c("Ring metadata", "20,000 × 64 B", 100 * 200 * 64, "B"), c("Keys per node", "100 million ÷ 100", 1e8 / 100, "keys"), c("Keys moved on adding a node", "100 million ÷ 101", 1e8 / 101, "keys")],
    patterns: [p("Strategy", "Choose a stable hash function for keys and positions.", "Changing hashes moves the entire keyspace."), p("Repository", "Separate ring membership from lookup.", "Clients need a consistent ring version.")],
    workflows: [f("Lookup", "Key|Hash function|Ring successor|Storage node", "Find the next clockwise virtual position using a sorted lookup."), f("Membership", "Node change|Ring builder|New ring version|Key migration", "Move affected ranges and coordinate the transition.")],
  },
  "unique-id-generator": {
    assumptions: "Example ID layout: 41 timestamp bits in milliseconds, 10 worker bits and 12 sequence bits. A sign bit remains unused in a signed 64-bit integer.",
    models: models("Generator id=UUID|workerId=Integer|lastTimestamp=Long|sequence=Integer", "WorkerLease workerId=Integer|expiresAt=Timestamp", "GeneratedId timestamp=Long|workerId=Integer|sequence=Integer", "Epoch startMs=Long|version=Integer"),
    relations: relations("WorkerLease 1→1 Generator", "Generator 1→* GeneratedId", "Epoch 1→* GeneratedId"),
    calculations: [c("Worker slots", "2¹⁰", 2 ** 10, "workers"), c("IDs per millisecond per worker", "2¹²", 2 ** 12, "IDs/ms"), c("Theoretical per-worker ceiling", "4,096 × 1,000", 4096 * 1000, "IDs/s"), c("Timestamp lifetime", "2⁴¹ ms ÷ 1,000 ÷ 86,400 ÷ 365.25", 2 ** 41 / 1000 / 86400 / 365.25, "years")],
    patterns: [p("Factory Method", "Create IDs from timestamp, worker and sequence fields.", "Worker allocation must avoid overlap."), p("Strategy", "Choose a defined response to clock rollback.", "Waiting can increase latency.")],
    workflows: [f("Generate", "Client|ID generator|Clock|Sequence|Encoded ID", "Increment the sequence within a millisecond and wait when exhausted."), f("Worker allocation", "Worker|Lease coordinator|Worker ID|Generator", "Assign distinct worker slots for concurrent generators.")],
  },
  "chat-system": {
    assumptions: "Example chat: 40 million messages/day at 500 B each, 90 days retention, 6× peak. Assume three recipient deliveries per message.",
    models: models("User id=UUID|displayName=String", "Conversation id=UUID|kind=Type", "Membership conversationId=UUID|userId=UUID", "Message id=UUID|conversationId=UUID|senderId=UUID|sequence=Long|body=Text", "Receipt messageId=UUID|userId=UUID|state=Status", "Attachment id=UUID|messageId=UUID|objectKey=String"),
    relations: relations("Conversation 1→* Membership", "User 1→* Membership", "Conversation 1→* Message", "Message 1→* Receipt", "Message 1→* Attachment"),
    calculations: [...volume("messages", 4e7, 500, 90, 6), c("Delivery attempts", "40 million × 3 ÷ 86,400", 4e7 * 3 / 86400, "attempts/s")],
    patterns: [p("Observer", "Notify online recipients after persistence.", "Duplicate events need deduplication."), p("State", "Track sent, delivered and read receipts.", "Receipts can arrive out of order.")],
    workflows: [f("Send", "Sender|Chat service|Message store|Delivery queue|Recipient", "Assign a conversation sequence before delivery."), f("History", "Client|History API|Message store|History page", "Fetch messages after a cursor on reconnect.")],
  },
  "notification-system": {
    assumptions: "Example service: 5 million notifications/day at 700 B each, 30 days retention, 10× peak and 1.2 attempts per notification.",
    models: models("Recipient id=UUID|locale=String", "Template id=UUID|channel=Channel|version=Integer", "Notification id=UUID|recipientId=UUID|templateId=UUID|state=Status", "DeliveryAttempt id=UUID|notificationId=UUID|time=Timestamp|result=Status", "Preference recipientId=UUID|channel=Channel|enabled=Boolean"),
    relations: relations("Recipient 1→* Notification", "Template 1→* Notification", "Notification 1→* DeliveryAttempt", "Recipient 1→* Preference"),
    calculations: [...volume("notifications", 5e6, 700, 30, 10), c("Delivery attempts", "5 million × 1.2 ÷ 86,400", 5e6 * 1.2 / 86400, "attempts/s")],
    patterns: [p("Factory Method", "Create email, push or SMS delivery adapters.", "Providers have different limits."), p("Strategy", "Choose retry delays per delivery channel.", "Retries increase total traffic.")],
    workflows: [f("Deliver", "Producer|Notification API|Queue|Channel worker|Provider", "Record each attempt and schedule transient failures for retry."), f("Preferences", "Recipient|Preference service|Notification service|Channel worker", "Apply channel preferences before dispatch.")],
  },
  "news-feed": {
    assumptions: "Example feed: 10 million posts/day, 100 feed reads per post, 500 follower entries per post at 100 B each and 8× peak.",
    models: models("Author id=UUID|name=String", "Post id=UUID|authorId=UUID|body=Text|createdAt=Timestamp", "Follow readerId=UUID|authorId=UUID", "FeedEntry readerId=UUID|postId=UUID|rank=Decimal", "Reaction readerId=UUID|postId=UUID|kind=Type"),
    relations: relations("Author 1→* Post", "Author 1→* Follow", "Post 1→* FeedEntry", "Post 1→* Reaction"),
    calculations: [c("Post rate", "10 million ÷ 86,400", 1e7 / 86400, "posts/s"), c("Read rate", "10 million × 100 ÷ 86,400", 1e7 * 100 / 86400, "reads/s"), c("Peak reads", "10 million × 100 ÷ 86,400 × 8", 1e7 * 100 / 86400 * 8, "reads/s"), c("Fan-out data", "10 million × 500 × 100 B", 1e7 * 500 * 100 / 1e12, "TB/day")],
    patterns: [p("Strategy", "Select fan-out on read or write by author size.", "Hybrid merging adds complexity."), p("Observer", "Send post events to feed workers.", "Workers may process an event twice.")],
    workflows: [f("Publish", "Author|Post service|Post store|Feed queue|Feed worker", "Populate follower feeds asynchronously."), f("Read", "Reader|Feed API|Feed cache|Post store", "Merge candidate posts and paginate by rank.")],
  },
  "web-crawler": {
    assumptions: "Example indexing job: 2 million pages/day averaging 150 KB, 90 days retention, 3× peak and 500 ms mean fetch time. Respect site crawl policies.",
    models: models("CrawlTask id=UUID|url=String|nextVisit=Timestamp|state=TaskState", "Page id=UUID|url=String|contentHash=String|fetchedAt=Timestamp", "Link sourcePageId=UUID|targetUrl=String", "Host id=UUID|name=String|nextAllowedAt=Timestamp", "CrawlRun id=UUID|startedAt=Timestamp|state=Status"),
    relations: relations("Host 1→* CrawlTask", "CrawlTask 1→0..1 Page", "Page 1→* Link", "CrawlRun 1→* CrawlTask"),
    calculations: [...volume("pages", 2e6, 150000, 90, 3), c("Concurrent fetches", "2 million ÷ 86,400 × 0.5 s", 2e6 / 86400 * .5, "fetches"), c("Peak concurrent fetches", "2 million ÷ 86,400 × 0.5 s × 3", 2e6 / 86400 * .5 * 3, "fetches")],
    patterns: [p("Strategy", "Select a revisit interval from observed page changes.", "Frequent revisits consume capacity."), p("State", "Track queued, fetched and completed crawl tasks.", "Retries need bounded attempts.")],
    workflows: [f("Crawl", "Seed URLs|Frontier|Fetch worker|Page store|Link extractor", "Schedule by host and deduplicate discovered URLs."), f("Revisit", "Page store|Revisit scheduler|Frontier|Fetch worker", "Refresh changed pages according to the crawl schedule.")],
  },
  zerodha: {
    assumptions: "Illustrative market session of 6 hours, 1 million orders/day at 1 KB per order, 10× peak. Market feed has 5,000 instruments updated twice per second.",
    models: models("Account id=UUID|cashBalance=Decimal", "Instrument id=UUID|symbol=String|exchange=String", "Order id=UUID|accountId=UUID|instrumentId=UUID|quantity=Integer|limitPrice=Decimal|state=OrderState", "Execution id=UUID|orderId=UUID|price=Decimal|quantity=Integer", "Position accountId=UUID|instrumentId=UUID|quantity=Integer", "PriceTick instrumentId=UUID|price=Decimal|time=Timestamp"),
    relations: relations("Account 1→* Order", "Instrument 1→* Order", "Order 1→* Execution", "Account 1→* Position", "Instrument 1→* PriceTick"),
    calculations: [...volume("orders", 1e6, 1000, 365, 10), c("Feed updates", "5,000 × 2 updates/s", 10000, "ticks/s"), c("Session order rate", "1,000,000 ÷ (6 × 3,600)", 1e6 / 21600, "orders/s")],
    patterns: [p("State", "Represent accepted, partially filled and completed orders.", "Transitions need explicit rules."), p("Strategy", "Choose order handling by order type.", "More variants need testing.")],
    workflows: [f("Order lifecycle", "Trader|Order service|Exchange adapter|Execution store|Position view", "Record each fill and update the position from executions."), f("Price stream", "Market feed|Price processor|Stream gateway|Trader", "Conflate rapid updates for clients that only need the latest quote.")],
  },
  flipkart: {
    assumptions: "Example sale day: 10 million order events at 2 KB each, 12× peak, 365 days retention. Catalog reads are modeled separately.",
    models: models("Customer id=UUID|name=String", "Product id=UUID|title=String|categoryId=UUID", "SKU id=UUID|productId=UUID|price=Decimal", "Stock skuId=UUID|warehouseId=UUID|available=Integer", "Cart id=UUID|customerId=UUID", "CartItem cartId=UUID|skuId=UUID|quantity=Integer", "Order id=UUID|customerId=UUID|state=OrderState|total=Decimal", "OrderLine id=UUID|orderId=UUID|skuId=UUID|quantity=Integer", "Payment id=UUID|orderId=UUID|state=Status", "Shipment id=UUID|orderId=UUID|state=Status"),
    relations: relations("Customer 1→* Cart", "Cart 1→* CartItem", "Product 1→* SKU", "SKU 1→* Stock", "Customer 1→* Order", "Order 1→* OrderLine", "Order 1→* Payment", "Order 1→* Shipment"),
    calculations: [...volume("order events", 1e7, 2000, 365, 12), c("Catalog reads", "10 million × 50 reads ÷ 86,400", 1e7 * 50 / 86400, "reads/s"), c("Peak catalog reads", "10 million × 50 ÷ 86,400 × 12", 1e7 * 50 / 86400 * 12, "reads/s")],
    patterns: [p("Saga", "Coordinate reservation, payment and shipment with compensating actions.", "Recovery adds state and operational complexity."), p("Strategy", "Choose fulfillment warehouse by location and stock.", "Selection can become expensive.")],
    workflows: [f("Checkout", "Customer|Cart service|Inventory reservation|Payment provider|Order service", "Reserve stock before confirming an order and release reservations on failure."), f("Fulfillment", "Order service|Fulfillment queue|Warehouse|Shipment tracker", "Track shipment independently from checkout.")],
  },
  whatsapp: {
    assumptions: "Example workload: 400 million messages/day, 500 B per message, 90 days retention and 6× peak. Media and group fan-out are additional.",
    models: models("User id=UUID|displayName=String", "Conversation id=UUID|kind=ConversationType", "Membership conversationId=UUID|userId=UUID|joinedAt=Timestamp", "Message id=UUID|conversationId=UUID|senderId=UUID|body=Bytes|sequence=Long", "Delivery messageId=UUID|recipientId=UUID|state=DeliveryState", "Attachment id=UUID|messageId=UUID|objectKey=String|sizeBytes=Long"),
    relations: relations("Conversation 1→* Membership", "User 1→* Membership", "Conversation 1→* Message", "Message 1→* Delivery", "Message 1→* Attachment"),
    calculations: [...volume("messages", 4e8, 500, 90, 6), c("Delivery attempts", "400 million × 3 recipients ÷ 86,400", 4e8 * 3 / 86400, "attempts/s"), c("Online connections", "20 million users × 40% online", 2e7 * .4, "connections")],
    patterns: [p("Observer", "Notify recipient workers when a message is persisted.", "Delivery must handle duplicate events."), p("Queue", "Buffer delivery while recipients are offline.", "Backlogs need retention limits.")],
    workflows: [f("Send", "Sender|Connection gateway|Message service|Message store|Delivery queue|Recipient", "Use conversation sequence numbers to reconcile history after reconnect."), f("Reconnect", "Recipient|History API|Message store|Client history", "Return messages after the last known sequence.")],
  },
  uber: {
    assumptions: "Example city fleet: 100,000 active drivers reporting every 4 seconds, 2 KB per location record, 24-hour hot retention and 3× peak. Trip workload is separate.",
    models: models("Rider id=UUID|name=String", "Driver id=UUID|vehicleId=UUID|state=DriverState", "Vehicle id=UUID|class=String|capacity=Integer", "Location driverId=UUID|point=GeoPoint|time=Timestamp", "Trip id=UUID|riderId=UUID|driverId=UUID|state=TripState", "TripStop id=UUID|tripId=UUID|point=GeoPoint|position=Integer", "Fare tripId=UUID|amount=Decimal|currency=String"),
    relations: relations("Driver 1→* Location", "Vehicle 1→* Driver", "Rider 1→* Trip", "Driver 1→* Trip", "Trip 1→* TripStop", "Trip 1→1 Fare"),
    calculations: [c("Location updates", "100,000 ÷ 4 s", 100000 / 4, "updates/s"), c("Peak updates", "25,000 × 3", 75000, "updates/s"), c("Daily location data", "25,000 × 86,400 × 2,000 B", 25000 * 86400 * 2000 / 1e12, "TB/day"), c("Three copies", "4.32 TB × 3", 25000 * 86400 * 2000 * 3 / 1e12, "TB")],
    patterns: [p("Strategy", "Select matching candidates using distance and availability.", "Ranking must balance pickup time and supply."), p("State", "Model requested, assigned, active and completed trips.", "Concurrent assignment needs coordination.")],
    workflows: [f("Match", "Rider|Trip service|Geo index|Matching service|Driver", "Find nearby candidates and reserve one available driver."), f("Track", "Driver|Location service|Geo index|Trip stream|Rider", "Keep the latest location in a short-lived index.")],
  },
  zomato: {
    assumptions: "Example food marketplace: 2 million orders/day, 3 KB per order, 365-day retention and 8× peak. Each active courier sends a location every 5 seconds.",
    models: models("Customer id=UUID|name=String", "Restaurant id=UUID|location=GeoPoint|state=Status", "MenuItem id=UUID|restaurantId=UUID|price=Decimal", "Order id=UUID|customerId=UUID|restaurantId=UUID|state=OrderState", "OrderItem orderId=UUID|menuItemId=UUID|quantity=Integer", "Courier id=UUID|state=Status", "Delivery id=UUID|orderId=UUID|courierId=UUID|state=Status", "Location courierId=UUID|point=GeoPoint|time=Timestamp"),
    relations: relations("Restaurant 1→* MenuItem", "Customer 1→* Order", "Restaurant 1→* Order", "Order 1→* OrderItem", "Order 1→0..1 Delivery", "Courier 1→* Delivery", "Courier 1→* Location"),
    calculations: [...volume("orders", 2e6, 3000, 365, 8), c("Courier updates", "40,000 ÷ 5 s", 40000 / 5, "updates/s")],
    patterns: [p("State", "Track preparation, pickup and delivery transitions.", "Late events require reconciliation."), p("Strategy", "Choose a courier using travel time and availability.", "Travel estimates can drift.")],
    workflows: [f("Place order", "Customer|Menu service|Order service|Restaurant|Delivery service", "Confirm availability and publish order progress."), f("Track delivery", "Courier|Location service|Tracking stream|Customer", "Update the map using the latest courier position.")],
  },
  netflix: {
    assumptions: "Example streaming day: 15 million sessions, 40 minutes each at 4 Mb/s, 3× peak. Assume 10,000 new hours/day with combined output bitrate 12 Mb/s.",
    models: models("Account id=UUID|region=String", "Profile id=UUID|accountId=UUID|name=String", "Title id=UUID|name=String|kind=TitleType", "Episode id=UUID|titleId=UUID|number=Integer", "Rendition id=UUID|titleId=UUID|bitrate=Long|manifest=String", "PlaybackSession id=UUID|profileId=UUID|titleId=UUID|positionSec=Integer", "WatchProgress profileId=UUID|titleId=UUID|positionSec=Integer", "CatalogWindow titleId=UUID|region=String|startsAt=Timestamp|endsAt=Timestamp"),
    relations: relations("Account 1→* Profile", "Title 1→* Episode", "Title 1→* Rendition", "Profile 1→* PlaybackSession", "Title 1→* PlaybackSession", "Title 1→* CatalogWindow"),
    calculations: [c("Average viewers", "15 million × 2,400 ÷ 86,400", 15e6 * 2400 / 86400, "viewers"), c("Peak bandwidth", "15 million × 2,400 ÷ 86,400 × 3 × 4 Mb/s", 15e6 * 2400 / 86400 * 3 * 4e6 / 1e9, "Gb/s"), c("Daily delivery", "15 million × 2,400 × 4 Mb/s ÷ 8", 15e6 * 2400 * 4e6 / 8 / 1e15, "PB/day"), c("Encoded output", "10,000 h × 3,600 × 12 Mb/s ÷ 8", 10000 * 3600 * 12e6 / 8 / 1e12, "TB/day")],
    patterns: [p("Strategy", "Select playback bitrate using bandwidth and buffer state.", "Frequent switches can reduce quality."), p("Factory Method", "Create device-specific playback plans.", "Device profiles require maintenance.")],
    workflows: [f("Playback", "Profile|Playback service|Catalog|Manifest|CDN edge|Media segments", "Resolve availability and return a playable manifest."), f("Ingest", "Studio source|Encoding queue|Encoding workers|Media storage|Catalog", "Publish titles after required outputs are available.")],
  },
  instagram: {
    assumptions: "Example photo workload: 20 million posts/day, 2 MB of stored images per post, 90 days retention, 5× peak. Feed reads are 100 per post.",
    models: models("Account id=UUID|handle=String", "Post id=UUID|authorId=UUID|createdAt=Timestamp|caption=Text", "Media id=UUID|postId=UUID|objectKey=String|kind=MediaType", "Follow followerId=UUID|authorId=UUID", "FeedEntry readerId=UUID|postId=UUID|rank=Decimal", "Comment id=UUID|postId=UUID|authorId=UUID|text=Text", "Like accountId=UUID|postId=UUID|createdAt=Timestamp"),
    relations: relations("Account 1→* Post", "Post 1→* Media", "Post 1→* Comment", "Post 1→* Like", "Post 1→* FeedEntry", "Account 1→* Follow"),
    calculations: [...volume("posts", 2e7, 2e6, 90, 5), c("Feed reads", "20 million × 100 ÷ 86,400", 2e7 * 100 / 86400, "reads/s"), c("Peak feed reads", "20 million × 100 ÷ 86,400 × 5", 2e7 * 100 / 86400 * 5, "reads/s")],
    patterns: [p("Strategy", "Choose fan-out on write or read based on audience size.", "Hybrid feeds need deduplication."), p("Observer", "Publish new posts to feed workers.", "Feed updates become eventually consistent.")],
    workflows: [f("Publish", "Creator|Media upload|Object storage|Post service|Feed queue", "Store media first, then publish the post."), f("Read feed", "Reader|Feed service|Feed cache|Post store|CDN edge", "Merge recent entries with high-fanout authors.")],
  },
};
