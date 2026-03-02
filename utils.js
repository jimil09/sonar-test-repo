/**
 * Utility functions for string and array manipulation
 */

function capitalize(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function reverseString(str) {
  return str.split('').reverse().join('');
}

function findMax(arr) {
  if (!arr || arr.length === 0) {
    return null;
  }
  return Math.max(...arr);
}

function filterEven(arr) {
  return arr.filter(num => num % 2 === 0);
}

module.exports = {
  capitalize,
  reverseString,
  findMax,
  filterEven
};
