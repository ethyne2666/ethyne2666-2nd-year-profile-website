## A processing pipeline
A stream reads elements from a source, passes them through intermediate operations and finishes with one terminal operation. It does not store data and does not modify the source.

| Stage | Examples |
| --- | --- |
| Source | `list.stream()`, `Stream.of(...)`, `IntStream.range(0, 10)` |
| Intermediate | `filter`, `map`, `flatMap`, `sorted`, `distinct`, `limit` |
| Terminal | `toList`, `collect`, `reduce`, `count`, `findFirst`, `forEach` |

## Filter and map
```java
record Order(String customer, String status, int total) {}

List<Order> orders = List.of(
    new Order("anu", "PAID", 500),
    new Order("ravi", "PENDING", 120),
    new Order("anu", "PAID", 250));

List<Integer> paidTotals = orders.stream()
    .filter(o -> o.status().equals("PAID"))
    .map(Order::total)
    .toList(); // [500, 250]
```

`toList()` exists since Java 16 and returns an unmodifiable list.

## Laziness
Nothing runs until the terminal operation. Elements then move through the pipeline one at a time, so short-circuit operations can stop early.

```java
Optional<Integer> firstBig = Stream.of(1, 5, 10, 20)
    .peek(n -> System.out.println("checking " + n))
    .filter(n -> n > 4)
    .findFirst();
// prints "checking 1" and "checking 5", then stops
```

## Grouping and summing
```java
Map<String, Long> countByStatus = orders.stream()
    .collect(Collectors.groupingBy(Order::status, Collectors.counting()));

Map<String, Integer> spendByCustomer = orders.stream()
    .filter(o -> o.status().equals("PAID"))
    .collect(Collectors.groupingBy(Order::customer,
             Collectors.summingInt(Order::total)));
// {anu=750}
```

## flatMap for nested data
Use `flatMap` when each element contains several values and you want one flat stream.

```java
List<List<String>> tags = List.of(List.of("java", "streams"), List.of("java", "jvm"));

List<String> unique = tags.stream()
    .flatMap(List::stream)
    .distinct()
    .sorted()
    .toList(); // [java, jvm, streams]
```

## Avoid surprises
- A stream can be consumed once. Create a new one for a second pass.
- Do not change shared variables inside `filter` or `map`. Return results instead.
- `Collectors.toMap` throws on duplicate keys unless you pass a merge function.
- Parallel streams add coordination cost. Measure before using them.

## Worked example: a sales summary
A common report asks for the top customers by paid amount. It combines filtering, grouping, sorting and limiting.

```java
List<String> topCustomers = orders.stream()
    .filter(o -> o.status().equals("PAID"))
    .collect(Collectors.groupingBy(Order::customer,
             Collectors.summingInt(Order::total)))
    .entrySet().stream()
    .sorted(Map.Entry.<String, Integer>comparingByValue().reversed())
    .limit(3)
    .map(Map.Entry::getKey)
    .toList();
```

Read it from top to bottom: keep paid orders, add up each customer's totals, order the results and take three names. The first pipeline ends at `collect`, and a second one starts from the map's entries.

When a pipeline grows past this size, extract a step into a named method. `paidTotalsByCustomer(orders)` explains intent better than one long chain, and you can test it on its own. A plain loop is also a reasonable choice when you must update several results in one pass or exit on a complex condition.

## FAQ
### Are streams faster than loops?
Not necessarily. Choose streams for readable transformations and measure when performance matters.

### What is the difference between map and flatMap?
`map` produces one output per input. `flatMap` turns each input into a stream and merges those streams.
