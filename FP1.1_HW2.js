const words = ["apple", "banana", "kiwi", "orange", "grape"];
const newWords = words.map((word)=>word.slice(0,3))
console.log(newWords)

const nums = [1, 2, 3, 4, 5];
const newNum = nums.map((num)=>num*num*num)
console.log(newNum)

const fruitsArray = ["apple", "banana", "kiwi", "orange", "grape"];
const newFruit = fruitsArray.map((f)=>f.slice(2))
console.log(newFruit)

const salaries = [5000, 7500, 12000, 3000, 9000];
const addBonus = salaries.map((a)=> ((a/100)*10)+a)
console.log(addBonus)

const names = ["Alice", "Bob", "Charlie", "David", "Eva"];
const newName = names.map((name)=>`Hello,${name}`)
console.log(newName)

const sentences = ["Hello, how are you?", "JavaScript is fun!", "Arrays are versatile."];
const newSentence =sentences.map((a)=> a.length)
console.log(newSentence)

const temperaturesCelsius = [0, 20, 37, -5, 10];
const ferienheight = temperaturesCelsius.map((a)=>a * 9/5 + 32)
console.log(ferienheight)

const prices = [50, 75, 120, 30, 90];
let newPrice = prices.map((a)=> a - ((a/100)*10))
console.log(newPrice)

const decimalNumbers = [50.245600, 750.56770, 12.567050, 300.5065, 9.23406789];
const twoDecimal = decimalNumbers.map((a)=> a.toFixed(2))
console.log(twoDecimal)

const namesArray = ["Alice", "Bob", "Charlie", "David", "Eva"];
const nameLength = namesArray.map((a)=> a + a.length)
console.log(nameLength)

