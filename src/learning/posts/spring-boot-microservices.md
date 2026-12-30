## Define the business boundary
Start with one deployable application while the domain is small. Split a service out when a team needs to release it on its own, or when one part must scale differently. Each split adds network calls, monitoring and deployment work.

A typical shop splits into an **order service**, which owns orders, and an **inventory service**, which owns stock.

## A small REST service
```java
record CreateOrder(@NotBlank String sku, @Positive int quantity) {}

@RestController
@RequestMapping("/orders")
class OrderController {
    private final OrderService orders;

    OrderController(OrderService orders) {
        this.orders = orders;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    Order create(@Valid @RequestBody CreateOrder request) {
        return orders.create(request.sku(), request.quantity());
    }
}
```

Constructor injection keeps dependencies visible and easy to replace in tests. Validation annotations need `spring-boot-starter-validation`.

## Configuration
Keep environment-specific values out of the code.

```yaml
spring:
  application:
    name: order-service
  datasource:
    url: ${DB_URL}
    username: ${DB_USER}
    password: ${DB_PASSWORD}
management:
  endpoints:
    web:
      exposure:
        include: health,metrics
```

## Follow an order
1. The order service saves an order as `PENDING`.
2. It asks inventory to reserve stock.
3. On success the order becomes `CONFIRMED`.
4. If stock is missing it becomes `REJECTED`.

Persisting each state lets the workflow recover after a restart.

## Calling another service
A synchronous call needs a timeout. Without one, a slow dependency can hold all your request threads.

```java
@Bean
RestClient inventoryClient(RestClient.Builder builder) {
    var factory = new SimpleClientHttpRequestFactory();
    factory.setConnectTimeout(Duration.ofSeconds(1));
    factory.setReadTimeout(Duration.ofSeconds(2));
    return builder.baseUrl("http://inventory:8080")
        .requestFactory(factory)
        .build();
}
```

For work that does not need an immediate answer, publish an event to a queue. Consumers must handle the same event arriving twice.

## Data ownership
Each service owns its tables. Other services use its API or its events, never its database. For reports across services, build a separate read model.

## Measure the system
Track request latency, error rate and queue age. Spring Boot Actuator exposes health and metrics endpoints. Protect them before exposing a service publicly.

## Test the business rule first
State transitions are the part most likely to break, and they need no running server to test.

```java
record Order(UUID id, String state) {
    Order confirm() {
        if (!state.equals("PENDING")) {
            throw new IllegalStateException("Order is not pending");
        }
        return new Order(id, "CONFIRMED");
    }
}

@Test
void confirmedOrderCannotBeConfirmedAgain() {
    var confirmed = new Order(UUID.randomUUID(), "PENDING").confirm();
    assertThrows(IllegalStateException.class, confirmed::confirm);
}
```

This rule also protects you from duplicate messages: a second confirmation is rejected and cannot silently repeat the work.

## Deploy and roll back safely
Give each service its own build and version. Change database schemas in steps that the old and new versions both understand: add a column, deploy code that writes it, fill in old rows, and only then make it required. If a release misbehaves, you can redeploy the previous image without repairing data by hand.

Log a request ID at the edge and pass it to every downstream call. When an order fails, that one value lets you follow it across services without guessing from timestamps.

## FAQ
### Do I need microservices for a student project?
Usually not. A well-organised single application is easier to build and deploy, and you can split it later.

### How do microservices share data?
Through APIs or events. Sharing one database couples the services again.
