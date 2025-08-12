// 7.   Task: Leap Year Checker
// Write a function that determines whether a given year is a leap year.
// Example: Happy New Year


const isLeapYear = (year) => {
  if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
    console.log(`${year} is a leap year. 🎉 Happy New Year!`);
  } else {
    console.log(`${year} is not a leap year.`);
  }
};


isLeapYear(2024); 
isLeapYear(2023); 
