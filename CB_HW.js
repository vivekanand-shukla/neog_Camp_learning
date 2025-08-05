console.log("Program 1 : ")
const getUserName = (firstName, callback) => {
  const fullName = `${firstName} Doe`;
  callback(fullName);
};


const greetUser = (fullName) => {
  console.log(`Hello, ${fullName}!`);
};

getUserName("John", greetUser);

console.log("Program 2 : ")
const calculateAge = (birthYear, callback) => {
  const currentYear = 2025;

  const age = currentYear - birthYear;
  callback(age);
};

const displayAge = (age) => {
  console.log(`You are ${age} years old!`);
};

calculateAge(1992, displayAge);

console.log("Program 3 : ")
const generateUsername = (firstName, callback) => {
  const username = `${firstName}_user`;
  callback(username);
};

const displayUsername = (username) => {
  console.log(`Your username is: ${username}!`);
};

generateUsername("John", displayUsername);

console.log("Program 4 : ")
const checkTemperature = (cel, callback) => {
  const f = (cel * 9/5) + 32;
  callback(f);
};

const displayTemperatureMessage = (tempF) => {
  if (tempF > 86) {
    console.log("The temperature is: Hot");
  } else if (tempF >= 50 && tempF <= 86) {
    console.log("The temperature is: Moderate");
  } else {
    console.log("The temperature is: Cold");
  }
};

checkTemperature(25, displayTemperatureMessage);

console.log("Program 5 : ")
const processArray = (numbers, callback) => {
  const result = [];
  for (let i = 0; i < numbers.length; i++) {
    result.push(callback(numbers[i]));
  }
  console.log(result);
};

const squareNumber = (num) => num * num;

const numbersArray = [1, 2, 3, 4, 5];
processArray(numbersArray, squareNumber);

console.log("Program 6 : ")
const processArraySum = (arr, callback) => {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    result.push(callback(arr[i]));
  }
  console.log(result);
};

const double = (num) => num * 2;

const Array2 = [2, 4, 6, 8, 10];
processArraySum(Array2, double);
