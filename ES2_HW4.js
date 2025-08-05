const calculateAverage = (arr) => {
  let sum = 0;
  for(let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum / arr.length;
};

console.log(calculateAverage([5, 10, 15])); 
const reverseString = (str) => {
  let reversed = "";
  for(let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
};

console.log(reverseString("world"));
const findLongestWord = (words) => {
  let longest = "";
  for(let i = 0; i < words.length; i++) {
    if(words[i].length > longest.length) {
      longest = words[i];
    }
  }
  return longest;
};

console.log(findLongestWord(["apple", "banana", "grapefruit"])); 

const calculateStringLength = (str) => {
  let count = 0;
  for(let i in str) {
    count++;
  }
  return count;
};

console.log(calculateStringLength("hello")); 

const students = [
  { name: "Alice", age: 20, grade: 85 },
  { name: "Bob", age: 22, grade: 92 },
  { name: "Charlie", age: 19, grade: 88 }
];

const calculateAverageGrade = (students) => {
  let total = 0;
  for(let i = 0; i < students.length; i++) {
    total += students[i].grade;
  }
  return total / students.length;
};

console.log("Average Grade: ", calculateAverageGrade(students));

const getNames = (students) => {
  let names = [];
  for(let i = 0; i < students.length; i++) {
    names.push(students[i].name);
  }
  return names;
};

console.log(getNames(students));

const calculateAverageAge = (students) => {
  let totalAge = 0;
  for(let i = 0; i < students.length; i++) {
    totalAge += students[i].age;
  }
  return totalAge / students.length;
};

console.log(calculateAverageAge(students));

const highGrades = (students) => {
  let result = [];
  for(let i = 0; i < students.length; i++) {
    if(students[i].grade >= 90) {
      result.push(students[i] );
    }
  }
  return result;
};

console.log(highGrades(students));

const isAnyBelow18 = (students) => {
  for(let i = 0; i < students.length; i++) {
    if(students[i].age < 18) {
      return true;
    }
  }
  return false;
};

console.log(isAnyBelow18(students));



const findStudentByName = (students, name) => {
  for(let i = 0; i < students.length; i++) {
    if(students[i].name === name) {
      return students[i];
    }
  }
  return "not found!";
};

console.log(findStudentByName(students, "Charlie"));
const getHighScoreStudents = (students) => {
  let high = [];
  for(let i = 0; i < students.length; i++) {
    if(students[i].grade > 85) {
      high.push(students[i].name);
    }
  }
  return high;
};

console.log(getHighScoreStudents(students));









