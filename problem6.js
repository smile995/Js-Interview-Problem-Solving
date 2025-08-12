// 6.Task: Array Reduction
// Create an array of numbers. Write a function that uses the reduce method to calculate the sum of all even numbers in the array.



const sumEvenNumbers = (numbers) => {
  return numbers.reduce((sum, num) => {
    if (num % 2 === 0) {
      return sum + num;
    }
    return sum;
  }, 0);
};


const arr = [1, 2, 3, 4, 5, 6];
console.log("Sum of Even Numbers:", sumEvenNumbers(arr));

