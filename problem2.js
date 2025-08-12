// Task: Object Manipulation
// Create an array of objects representing books with properties like title, author, and year. Write a function that takes the array and returns a new array with only the book titles. Print the result.


const books = [
  { title: "The Alchemist", author: "Paulo Coelho", year: 1988 },
  { title: "Atomic Habits", author: "James Clear", year: 2018 },
  { title: "Clean Code", author: "Robert C. Martin", year: 2008 }
];


function getBookTitles(bookArray) {
  return bookArray.map(book => book.title);
}

const titles = getBookTitles(books);
console.log(titles);
