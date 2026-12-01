"use strict";

/**
 * Find a value in an ascending, sorted array with binary search.
 *
 * @param {readonly number[]} array - The values to search.
 * @param {number} targetValue - The value to find.
 * @returns {number} The index of a matching value, or -1 when it is absent.
 */
function doSearch(array, targetValue) {
  let min = 0;
  let max = array.length - 1;

  while (min <= max) {
    const guess = min + Math.floor((max - min) / 2);

    if (array[guess] === targetValue) {
      return guess;
    }

    if (array[guess] < targetValue) {
      min = guess + 1;
    } else {
      max = guess - 1;
    }
  }

  return -1;
}

module.exports = doSearch;
