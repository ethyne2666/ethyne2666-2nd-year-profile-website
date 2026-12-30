## Start with the access pattern
Before picking a class, write down how your code will use the data. Do you read by position, check whether something already exists, or look a value up by a key? The answer points to one of three interfaces: `List`, `Set` or `Map`.

| Need | Interface | Usual implementation |
| --- | --- | --- |
| Keep order, allow duplicates | `List` | `ArrayList` |
| Keep elements unique | `Set` | `HashSet` |
| Look up a value by key | `Map` | `HashMap` |
| Keep keys sorted | `NavigableMap` | `TreeMap` |
| Queue or stack behaviour | `Deque` | `ArrayDeque` |

Declare variables with the interface type. You can then swap the implementation without touching the code that uses it.

## ArrayList and LinkedList
`ArrayList` is backed by an array. Reading by index takes constant time and appending is amortized constant time. Inserting at the front shifts every later element.

`LinkedList` can insert at a position you already hold an iterator to, but finding that position is linear. Its nodes are spread across memory, so in practice `ArrayList` is the better default. For a queue or stack, use `ArrayDeque`.

```java
List<String> stack = new ArrayList<>();
stack.add("home");
stack.add("blog");
String last = stack.remove(stack.size() - 1); // "blog"

Deque<String> queue = new ArrayDeque<>();
queue.offer("first");
queue.offer("second");
String next = queue.poll(); // "first"
```

## HashMap, equals and hashCode
`HashMap` and `HashSet` find entries using `hashCode()` and confirm them using `equals()`. Two equal objects must return the same hash code. A record implements both for you from its components.

```java
record User(long id, String email) {}

Set<User> users = new HashSet<>();
users.add(new User(1, "a@example.com"));
users.add(new User(1, "a@example.com"));
System.out.println(users.size()); // 1
```

Never change a field that takes part in equality while the object is used as a key. The entry stays in the old bucket and lookups stop finding it.

## Counting and grouping with Map
`merge` and `computeIfAbsent` replace the usual "check, then put" code.

```java
Map<String, Integer> visits = new HashMap<>();
for (String slug : List.of("java", "docker", "java")) {
    visits.merge(slug, 1, Integer::sum);
}
// {java=2, docker=1}

Map<Character, List<String>> byInitial = new TreeMap<>();
for (String name : List.of("Ravi", "Anu", "Asha")) {
    byInitial.computeIfAbsent(name.charAt(0), k -> new ArrayList<>()).add(name);
}
// {A=[Anu, Asha], R=[Ravi]}
```

## Ordering and sorting
- `HashMap` gives no iteration order guarantee.
- `LinkedHashMap` keeps insertion order, and can keep access order for a small LRU cache.
- `TreeMap` keeps keys sorted and supports range queries such as `headMap` and `ceilingKey`.

```java
class LruCache<K, V> extends LinkedHashMap<K, V> {
    private final int capacity;

    LruCache(int capacity) {
        super(16, 0.75f, true); // true = access order
        this.capacity = capacity;
    }

    @Override
    protected boolean removeEldestEntry(Map.Entry<K, V> eldest) {
        return size() > capacity;
    }
}
```

## Common mistakes
- `List.of` and `Map.of` return unmodifiable collections. Calling `add` throws `UnsupportedOperationException`.
- Removing from a list inside a for-each loop throws `ConcurrentModificationException`. Use `removeIf`.
- `HashMap` is not thread-safe. Use `ConcurrentHashMap` when several threads write.

## Worked example: a library catalogue
Suppose a small library app must list books in the order they were added, stop duplicate ISBNs and find a book by ISBN quickly. One `LinkedHashMap` covers all three needs: keys are unique, lookup is fast and iteration follows insertion order.

```java
record Book(String isbn, String title) {}

class Catalogue {
    private final Map<String, Book> books = new LinkedHashMap<>();

    boolean add(Book book) {
        return books.putIfAbsent(book.isbn(), book) == null;
    }

    Optional<Book> find(String isbn) {
        return Optional.ofNullable(books.get(isbn));
    }

    List<Book> all() {
        return List.copyOf(books.values());
    }
}
```

The map is private, and `all()` returns a copy. Callers cannot add a book behind the class's back, so the uniqueness rule is enforced in one place. Start a design this way, from the rules, and the choice of collection usually becomes obvious.

If the requirement changed to "list books alphabetically by title", you would not need to replace the map. Sort a copy when you display it, and keep the storage optimised for the operation that happens most often.

## FAQ
### Which Java collection should I use by default?
Use `ArrayList` for sequences, `HashSet` for uniqueness and `HashMap` for lookups. Change only when ordering, sorting or concurrency needs say so.

### Is HashMap lookup always constant time?
No. It is constant time on average with well distributed hashes. Many colliding keys make it slower.
