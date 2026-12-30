## Why an index helps
Without an index the database may read every row to find a few. A B-tree index keeps selected column values sorted with pointers to rows, so it can jump to the matching range.

## Create a composite index
```sql
CREATE TABLE orders (
    id          BIGSERIAL PRIMARY KEY,
    customer_id BIGINT      NOT NULL,
    status      TEXT        NOT NULL,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX orders_customer_date_idx
    ON orders (customer_id, created_at DESC);
```

## Column order matters
| Query filter | Can use the index well? |
| --- | --- |
| `customer_id = 42` | Yes |
| `customer_id = 42 AND created_at > ...` | Yes |
| `created_at > ...` only | Usually not |

Put columns compared with `=` first, then the range or sort column.

## Read the query plan
```sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT id, created_at
FROM orders
WHERE customer_id = 42
ORDER BY created_at DESC
LIMIT 20;
```

Look for `Index Scan` or `Index Only Scan`, and compare estimated rows with actual rows. A `Seq Scan` is not always bad: on a small table, or when most rows match, it can be cheaper.

## Partial and expression indexes
```sql
CREATE INDEX orders_pending_idx
    ON orders (created_at)
    WHERE status = 'PENDING';

CREATE TABLE users (email TEXT NOT NULL);
CREATE UNIQUE INDEX users_email_lower_idx ON users (lower(email));
```

## Account for write costs
Every insert, and many updates, must update the indexes too. They take disk space and memory. Remove indexes your workload never uses, after checking the statistics.

```sql
SELECT indexrelname, idx_scan
FROM pg_stat_user_indexes
ORDER BY idx_scan;
```

## Paginate without large offsets
`OFFSET 100000` still reads and discards all those rows. Keyset pagination continues from the last row you showed, which an index can do directly.

```sql
SELECT id, created_at
FROM orders
WHERE customer_id = 42
  AND (created_at, id) < ('2026-06-01 00:00:00+00', 5000)
ORDER BY created_at DESC, id DESC
LIMIT 20;
```

Include `id` as a tie-breaker so rows with the same timestamp are neither skipped nor repeated. An index on `(customer_id, created_at DESC, id DESC)` matches this query.

## Add an index to a live table
A normal `CREATE INDEX` blocks writes while it builds. PostgreSQL offers `CREATE INDEX CONCURRENTLY`, which allows writes to continue but takes longer and cannot run inside a transaction block. If it fails, it can leave an invalid index that you should drop before trying again. Measure the query before and after, so you know the index earned its cost.

## FAQ
### Does a primary key create an index?
Yes. PostgreSQL creates a unique B-tree index for primary keys and unique constraints.

### Should every column be indexed?
No. Index the columns your frequent queries filter, join or sort on.
