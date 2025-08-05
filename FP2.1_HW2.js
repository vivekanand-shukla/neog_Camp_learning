console.log("Program 1: ")
const nums = [12, 5, 20, 7, 8, 15, 30];
const evenNumbers = nums.filter(num => num % 2 === 0);
console.log(evenNumbers); 

console.log("Program 2: ")
const words = ["kiwi", "mango", "apple", "orange", "banana"];
const longWords = words.filter(word => word.length > 5);
console.log(longWords); 

console.log("Program 3: ")
const words1 = ["Sun", "Moon", "Star", "Planet", "Saturn"];
const wordStartS = words1.filter(a => a.startsWith('S'))
console.log(wordStartS)



console.log("Program 4: ")
const threeMultiples = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const notMultiplesOfThree = threeMultiples.filter(num => num % 3 != 0);

console.log(notMultiplesOfThree);
console.log("Program 5: ")
const numbs = [21, 22, 23, 24, 25, 26, 27, 28, 29, 30];
const divisibleBy7And3 = numbs.filter(num => num % 7 === 0 && num % 3 === 0);

console.log(divisibleBy7And3); 

console.log("Program 6: ")
const words2 = ["APPLE", "banana", "KIWI", "orange", "GRAPE"];
const lowercaseWords = words2.filter(word => word === word.toLowerCase());

console.log(lowercaseWords);
console.log("Program 7: ")
const wordsY = ["happy", "sad", "sunny", "cloudy", "rainy"];
const a = wordsY.filter((e)=> (e.includes('a')) === false)
console.log(a)
console.log("Program 8: ")
const numsOnetoTen = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const multiplesOf2Or3 = numsOnetoTen.filter(num => num % 2 === 0 || num % 3 === 0);

console.log(multiplesOf2Or3)
console.log("Program 9: ")
const feelingWords = ["happy", "sad", "weepy", "sleepy", "rainy"];

const YorA = feelingWords.filter(word => word.includes('y') || word.includes('a'));

console.log(YorA);
console.log("Program 10: ")
const newNums = [41, 12, 31, 14, 52, 6, 27, 38, 29, 100];

const between20And40 = newNums.filter(num => num >= 20 && num <= 40);

console.log(between20And40);


