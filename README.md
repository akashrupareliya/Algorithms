# Algorithms

This repository contains small, standalone algorithm implementations. The current example is
binary search in [`BinarySearch.js`](BinarySearch.js).

## Binary search

`doSearch(array, targetValue)` returns the index of a matching value, or `-1` when the value is
absent. The input array must be sorted in ascending order. If a value appears more than once, the
function may return any matching index.

Binary search takes **O(log n)** time and **O(1)** extra space.

```js
const doSearch = require("./BinarySearch");

doSearch([2, 5, 8, 12, 16], 12); // 3
doSearch([2, 5, 8, 12, 16], 7);  // -1
```

## Tests

The tests use Node.js's built-in test runner. Run them from the repository root with:

```sh
node --test
```
