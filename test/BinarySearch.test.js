"use strict";

const assert = require("node:assert/strict");
const test = require("node:test");

const doSearch = require("../BinarySearch");

test("returns the index of a value in the array", () => {
  assert.equal(doSearch([2, 5, 8, 12, 16], 12), 3);
});

test("returns -1 when the value is absent", () => {
  assert.equal(doSearch([2, 5, 8, 12, 16], 7), -1);
  assert.equal(doSearch([2, 5, 8, 12, 16], 0), -1);
  assert.equal(doSearch([2, 5, 8, 12, 16], 20), -1);
});

test("handles empty and single-value arrays", () => {
  assert.equal(doSearch([], 1), -1);
  assert.equal(doSearch([1], 1), 0);
  assert.equal(doSearch([1], 2), -1);
});

test("returns a matching index when values are duplicated", () => {
  const array = [1, 2, 2, 2, 3];
  const index = doSearch(array, 2);

  assert.notEqual(index, -1);
  assert.equal(array[index], 2);
});
