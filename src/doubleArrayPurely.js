const doubleArrayPurely = (arr) => {
  const doubled = [...arr]
  for (let i = 0; i < doubled.length; i++) {
    doubled[i] *= 2;
  }
  return doubled;
};

// -----------------------
// MANUAL TESTING (Remove this code when you're done testing)
// -----------------------

const nums = [1, 2, 3, 4];
const copyOfNums = doubleArrayPurely(nums);

console.log(nums);
console.log(copyOfNums);

module.exports = { doubleArrayPurely };
