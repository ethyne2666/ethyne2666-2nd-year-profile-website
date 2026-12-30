## Array fundamentals
An array stores elements next to each other, so reading index `i` takes constant time. Searching an unsorted array takes linear time, and inserting at the front means shifting every element.

| Operation | Array | Hash map (average) |
| --- | --- | --- |
| Read by index or key | O(1) | O(1) |
| Search by value | O(n) | O(n) |
| Insert at end / new key | O(1) amortized | O(1) amortized |
| Insert at front | O(n) | not ordered |

## Two-sum
For each number, check whether its complement has already been seen.

```java
static int[] twoSum(int[] values, int target) {
    Map<Integer, Integer> seen = new HashMap<>();
    for (int i = 0; i < values.length; i++) {
        Integer j = seen.get(target - values[i]);
        if (j != null) return new int[] { j, i };
        seen.put(values[i], i);
    }
    return new int[0];
}
```

This takes O(n) expected time and O(n) extra space. Checking before storing stops an element matching itself.

## Two pointers on a sorted array
If the array is already sorted, two indices solve the same problem with constant extra space.

```java
static int[] twoSumSorted(int[] values, int target) {
    int left = 0, right = values.length - 1;
    while (left < right) {
        int sum = values[left] + values[right];
        if (sum == target) return new int[] { left, right };
        if (sum < target) left++;
        else right--;
    }
    return new int[0];
}
```

## Prefix sums with a map
To count subarrays that add up to `k`, remember how often each running total has appeared.

```java
static int subarraySum(int[] values, int k) {
    Map<Integer, Integer> counts = new HashMap<>();
    counts.put(0, 1);
    int sum = 0, result = 0;
    for (int v : values) {
        sum += v;
        result += counts.getOrDefault(sum - k, 0);
        counts.merge(sum, 1, Integer::sum);
    }
    return result;
}
```

For `[1, 1, 1]` and `k = 2` the answer is 2. It also works with negative numbers, where a sliding window fails.

## Test the edge cases
- Empty input and a single element.
- Duplicate values.
- Negative numbers and zero.
- Sums that could overflow `int`.

## Frequency counting: valid anagram
Two words are anagrams when they use the same letters the same number of times. For lowercase English letters, an array of 26 counters works as a very small hash table.

```java
static boolean isAnagram(String a, String b) {
    if (a.length() != b.length()) return false;
    int[] counts = new int[26];
    for (int i = 0; i < a.length(); i++) {
        counts[a.charAt(i) - 'a']++;
        counts[b.charAt(i) - 'a']--;
    }
    for (int c : counts) {
        if (c != 0) return false;
    }
    return true;
}
```

The time is O(n) and the extra space is constant. If the input can contain any character, switch to a `Map<Character, Integer>`.

## How to recognise the pattern in an interview
Phrases such as "seen before", "count of", "group by" and "find a pair" suggest a hash map. "Sorted input" or "in place" suggests two pointers. Say the brute-force solution first, name the repeated work in it, and then pick the structure that remembers that work. Interviewers usually care as much about this reasoning as about the final code.

## FAQ
### When should I use a hash map instead of an array?
When keys are sparse or not integers. For a small fixed range, such as 26 letters, an array is simpler and faster.

### Why is hash map lookup O(1) only on average?
Keys can collide in the same bucket, which adds work.
