## Clarify the scope
Write down who uses the system and what they need to do. Separate **functional** requirements (create a link, open a link) from **quality** requirements (latency, availability, retention). Say what is out of scope.

## Estimate traffic
Take 1 million daily active users making 20 requests each.

```text
Daily requests = 1,000,000 × 20        = 20,000,000
Average rate   = 20,000,000 / 86,400   ≈ 231 requests/s
Peak (×5)      = 231.5 × 5             ≈ 1,157 requests/s
```

## Estimate storage
```text
Per day   = 1,000,000 records × 2 KB   = 2 GB
Per year  = 2 GB × 365                 = 730 GB
3 copies  = 730 GB × 3                 ≈ 2.2 TB, before indexes
```

## Draw the critical path
Trace one write and one read from the client to storage.

```text
Client → Load balancer → API → Cache → Database
                           └→ Queue → Worker
```

| Building block | Solves | Costs |
| --- | --- | --- |
| Load balancer | Spreads traffic, removes unhealthy servers | One more hop |
| Cache | Fast repeated reads | Stale data, invalidation |
| Queue | Absorbs bursts | Delay, duplicate delivery |
| Read replica | More read capacity | Replication lag |

## Cache-aside in code
```java
Product find(long id) {
    Product cached = cache.get(id);
    if (cached != null) return cached;

    Product product = repository.findById(id);
    cache.put(id, product, Duration.ofMinutes(5));
    return product;
}
```

## Plan for failure
For each dependency, decide what happens when it is slow or down. Set timeouts, retry only safe operations with backoff, and return a reduced result where you can.

## Availability targets
| Availability | Downtime per year |
| --- | --- |
| 99% | about 3.65 days |
| 99.9% | about 8.8 hours |
| 99.99% | about 53 minutes |

## Worked example: a URL shortener
Requirements: create a short link, redirect from it, and keep links for five years. Assume 100 new links and 10,000 redirects per second.

```text
New links in 5 years = 100 × 86,400 × 365 × 5  ≈ 15.8 billion
Base62, 7 characters = 62^7                    ≈ 3.5 trillion keys
Storage at 500 B each                          ≈ 7.9 TB per copy
```

Seven characters leave plenty of room. Reads outnumber writes 100 to 1, so a cache in front of the database matters more than write throughput. The data volume also tells you early that partitioning by key is worth planning.

## Discuss trade-offs, not just boxes
Each choice should answer a requirement. A `301` redirect lets browsers cache the destination and reduces load, but you lose click counts. A `302` keeps every click visible at the cost of more traffic. State which requirement decides it, and what you would measure to know you chose well.

## FAQ
### How accurate must capacity estimates be?
The order of magnitude is what matters. It tells you whether one database is enough or partitioning is needed.

### Should I add a cache from the start?
Add it when measurements show repeated reads are a bottleneck.
