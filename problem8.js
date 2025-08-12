// 8. Task: Unique Values
// Create an array of numbers with some duplicate values. Write a function to filter out the duplicate values and return a new array with only unique numbers. Print the result.




function getUniqueValues(arr) {
  return arr.filter((value, index, self) => self.indexOf(value) === index);
}

const numbers = [1, 2, 3, 2, 4, 5, 3, 1, 6, 7, 6];

const uniqueNumbers = getUniqueValues(numbers);

console.log("Original Array:", numbers);
console.log("Unique Numbers:", uniqueNumbers);
