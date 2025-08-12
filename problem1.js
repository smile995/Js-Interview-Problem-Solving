
// 1.Task: Array Filtering and Mapping
// Create an array of objects, each representing a person with properties like name, age, and gender. Write a function to filter out all females and then map the remaining people to an array of names. Print the final result.
const people = [
  { name: "Rahim", age: 25, gender: "male" },
  { name: "Karim", age: 30, gender: "male" },
  { name: "Rima", age: 22, gender: "female" },
  { name: "Sima", age: 27, gender: "female" },
  { name: "Hasan", age: 35, gender: "male" }
];


function getMaleNames(arr) {
  return arr
    .filter(person => person.gender !== "female")
    .map(person => person.name); 
}


const maleNames = getMaleNames(people);
console.log(maleNames);