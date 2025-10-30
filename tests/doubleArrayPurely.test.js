const { doubleArrayPurely } = require('../src/doubleArrayPurely');

test('doubles each value in the array', () => {
  expect(doubleArrayPurely([1, 2, 3, 4])).toEqual([2, 4, 6, 8]);
});

test('does not mutate the original array', () => {
  const original = [1, 2, 3, 4];
  const copy = doubleArrayPurely(original);
  expect(copy).not.toBe(original);
  expect(copy).toEqual([2, 4, 6, 8]);
  expect(original).toEqual([1, 2, 3, 4]);
});