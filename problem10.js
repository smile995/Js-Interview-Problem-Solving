// 10.Task: Advanced Sorting
// Create an array of objects representing students with 'name' and 'grades' properties. Write a function to sort the students by average grade in descending order.



const students = [
  { name: "Alice", grades: [85, 90, 78] },
  { name: "Bob", grades: [70, 80, 65] },
  { name: "Charlie", grades: [95, 92, 88] }
];


const average = (grades) => {
  const total = grades.reduce((sum, grade) => sum + grade, 0);
  return total / grades.length;
};


const sortStudentsByAverageGrade = (studentArray) => {
  return studentArray.sort((a, b) => average(b.grades) - average(a.grades));
};


const sortedStudents = sortStudentsByAverageGrade(students);
console.log(sortedStudents);
