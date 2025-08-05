console.log("program 1 : ")
const words = ["apple", "banana", "kiwi", "orange", "grape"];
let longestWord = words.reduce((a,c) => c.length>a.length ?c :a ,words[0])
console.log(longestWord)
console.log("program 2 : ")
const numbers = [10, 5, 8, 20, 15];
const miniumNumberInArray = numbers.reduce((a,c)=> c<a?c:a,numbers[0])
console.log(miniumNumberInArray)
console.log("program 3 : ")
const wordsLength = ["apple", "banana", "kiwi", "orange", "grape"];
const totalLengthOfStringInArray = wordsLength.reduce((a,c)=>a+c.length ,0)
console.log(totalLengthOfStringInArray)
console.log("program 4 : ")
const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const totalEven = nums.reduce((a,c)=>(c%2===0)?++a:a,0)
console.log(totalEven)
console.log("program 5 : ")
const wordsCaps = ["hello", "world", "how", "are", "you"];
const newWordCaps = wordsCaps.reduce((a,c)=> a+c.charAt(0).toUpperCase()+c.slice(1)+" "  ,"")
console.log(newWordCaps)
console.log("program 6 : ")
const numsAvg = [10, 15, 20, 25, 30];
const avgOfArr = numsAvg.reduce((a,c)=> a+c/5 ,0)
console.log(avgOfArr)
console.log("program 7 : ")
const numbers1 = [1, 2, 3, 4, 5];
const sumOfSquareOfArr = numbers1.reduce((a,c) => c*c+a ,0)
console.log(sumOfSquareOfArr)
console.log("program 8 : ")
const stationeryWords = ["pen", "notebook", "eraser", "notebook", "pencil", "notebook", "pencil"];

let a = stationeryWords.reduce((a,c)=>{
a[c]= (a[c] || 0)+1
  return a
},{})
console.log(a)

console.log("program 9 : ")
const wordsLetter = ["apple", "banana", "kiwi", "orange", "grape"];
const w = wordsLetter.reduce((a,c)=> {
  const f = c.charAt(0)
  a[f] = (a[c] || 0)+1
  return a
},{})
console.log(w)
console.log("program 10 : ")
const numPositive = [-2, 3, 4, -5, 6];
const productOfPositiveNumbers = numPositive.reduce((a,c)=> c>0?a*c:a ,1)
console.log(productOfPositiveNumbers)
