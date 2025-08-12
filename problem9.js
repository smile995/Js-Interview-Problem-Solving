// 09. Task: Find Maximum Value:
// Write a function that takes an array of numbers and returns the maximum value.


const findMaxValue = (arr) => Math.max(...arr);

const numbers = [45, 12, 78, 34, 90, 21];
console.log("Maximum Value:", findMaxValue(numbers));
