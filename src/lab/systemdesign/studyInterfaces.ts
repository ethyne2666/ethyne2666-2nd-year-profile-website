// Proposed interfaces for the study models. These are not vendor API contracts.
export const STUDY_INTERFACES: Record<string, [string, string][]> = {
  zerodha: [
    ["POST /orders", "Create an order in the accepted state and return its identifier."],
    ["GET /orders/{id}", "Return order status and the executions recorded so far."],
    ["GET /positions", "Return quantities derived from completed executions."],
  ],
  flipkart: [
    ["GET /products?cursor=…", "Return a page of catalog results with current prices."],
    ["POST /carts/{id}/items", "Update the requested SKU quantity and return the cart total."],
    ["POST /orders", "Reserve inventory and create an order. Release the reservation if payment fails."],
  ],
  whatsapp: [
    ["SendMessage", "Append a message to the conversation and return its sequence."],
    ["GetHistory(conversation, cursor)", "Return the next page after the supplied sequence."],
    ["AcknowledgeDelivery", "Update the recipient delivery record without duplicating it."],
  ],
  uber: [
    ["POST /trips", "Create a trip request and start nearby-driver matching."],
    ["POST /drivers/{id}/locations", "Update the latest position used by the geographic index."],
    ["GET /trips/{id}", "Return current trip state, location and estimated arrival."],
  ],
  zomato: [
    ["GET /restaurants/{id}/menu", "Return available menu items and prices."],
    ["POST /orders", "Create an order with item quantities and a delivery address."],
    ["GET /orders/{id}/tracking", "Return the latest preparation and delivery state."],
  ],
  netflix: [
    ["GET /catalog?profile=…", "Return titles available for the profile and region."],
    ["POST /playback-sessions", "Resolve a title and return its available playback manifest."],
    ["PUT /progress/{titleId}", "Store the latest playback position for the profile."],
  ],
  instagram: [
    ["POST /posts", "Publish a post referencing previously uploaded media."],
    ["GET /feed?cursor=…", "Return ranked entries with a cursor for the next page."],
    ["POST /posts/{id}/likes", "Record a like once per account and post."],
  ],
  "url-shortener": [
    ["POST /links", "Allocate a code and persist the destination mapping."],
    ["GET /{code}", "Resolve the code from cache or storage and redirect the browser."],
    ["GET /links/{code}/stats", "Return aggregated redirect counts by day."],
  ],
  "consistent-hashing": [
    ["lookup(key, ringVersion)", "Find the clockwise successor for the hashed key."],
    ["addNode(node)", "Build a new ring version and identify affected key ranges."],
    ["removeNode(nodeId)", "Transfer affected ranges to surviving nodes."],
  ],
  "unique-id-generator": [
    ["nextId()", "Combine the current timestamp, worker slot and sequence."],
    ["allocateWorker()", "Assign a distinct worker slot for the generator lifetime."],
  ],
  "chat-system": [
    ["sendMessage(conversation, body)", "Persist a message and return its sequence number."],
    ["getHistory(conversation, cursor)", "Return messages after the last known sequence."],
    ["acknowledge(messageId)", "Advance the recipient receipt state."],
  ],
  "notification-system": [
    ["POST /notifications", "Enqueue a notification using the requested template and channel."],
    ["GET /notifications/{id}", "Return delivery state and attempt history."],
    ["PUT /preferences/{recipientId}", "Update enabled delivery channels."],
  ],
  "news-feed": [
    ["POST /posts", "Persist a post and publish an event for feed workers."],
    ["GET /feed?cursor=…", "Return ranked entries and a continuation cursor."],
    ["POST /follows", "Record a reader's subscription to an author."],
  ],
  "web-crawler": [
    ["schedule(url, nextVisit)", "Add a crawl task to the host-aware frontier."],
    ["recordPage(taskId, content)", "Store the fetched page and extracted links."],
    ["scheduleRevisit(pageId)", "Choose the next visit based on observed changes."],
  ],
};
