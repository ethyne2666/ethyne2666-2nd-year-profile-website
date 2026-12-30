## Decouple work
A **producer** publishes a message describing work. A **consumer** processes it later. An order API can reply immediately while a worker sends the receipt.

| Model | Who receives a message | Typical tool |
| --- | --- | --- |
| Work queue | One consumer of the group | RabbitMQ |
| Publish and subscribe | Every subscriber group | Apache Kafka |

## Publish and consume with Spring Kafka
```java
record OrderCreated(UUID eventId, UUID orderId) {}

@Service
class OrderEvents {
    private final KafkaTemplate<String, OrderCreated> kafka;

    OrderEvents(KafkaTemplate<String, OrderCreated> kafka) {
        this.kafka = kafka;
    }

    void publish(OrderCreated event) {
        kafka.send("orders", event.orderId().toString(), event);
    }

    @KafkaListener(topics = "orders", groupId = "receipts")
    void sendReceipt(OrderCreated event) {
        // handle the event
    }
}
```

Using the order ID as the key keeps one order's events in the same partition, so they stay in order.

## Handle duplicates
Many systems deliver **at least once**. Record processed event IDs in the same transaction as the business change.

```sql
CREATE TABLE processed_events (event_id UUID PRIMARY KEY);

INSERT INTO processed_events (event_id)
VALUES ('7b0c3f3e-1f6a-4a53-9c3c-2f6f0b1d8a11')
ON CONFLICT (event_id) DO NOTHING;
-- 0 rows inserted means this event was already handled
```

An external side effect, such as sending email, needs its own idempotency key.

## Retries and dead letters
Retry temporary failures with growing delays and a fixed limit. Then move the message to a dead-letter queue for review, so one bad message does not block the rest.

```text
attempt 1 → wait 1 s → attempt 2 → wait 2 s → attempt 3 → dead-letter queue
```

## Plan capacity
```text
Arrival rate      = 1,000 messages/s
One worker        =   100 messages/s
Bare minimum      = 10 workers
At 70% load       = ceil(1,000 / 70) = 15 workers
```

Watch the age of the oldest pending message. It shows delay that users actually feel.

## The dual-write problem
Saving an order and publishing its event are two separate operations. If the process stops between them, the order exists but no one hears about it. The **transactional outbox** pattern stores the event in the same database transaction as the order.

```sql
BEGIN;
INSERT INTO orders (id, status) VALUES (101, 'PENDING');
INSERT INTO outbox (event_type, payload)
VALUES ('OrderCreated', '{"orderId": 101}');
COMMIT;
```

A separate relay reads unsent rows, publishes them and marks them as sent. It may publish one twice after a crash, which is why consumers must still be idempotent.

## Watch for back-pressure
A queue hides a slow consumer only for a while. If messages arrive faster than they are processed, the backlog grows without limit. Alert on the age of the oldest message, decide how long a delay users can accept, and add consumers or slow producers before you reach it.

## FAQ
### Is exactly-once delivery possible?
Some systems offer it within their own boundaries. For external effects, design consumers to be idempotent.

### When should I avoid a queue?
When the caller needs the result immediately, a direct call is simpler.
