const words = ["apple", "banana", "kiwi", "orange", "grape"];
const lengthSting = words.map((word)=>word.length)
console.log(lengthSting)

const numbers = [1, 2, 3, 4, 5];
let arraySquere = numbers.map((number)=>number **2)
console.log(arraySquere)

const fruits = ["apple", "banana", "kiwi", "orange", "grape"];
let fruitUpperCase = fruits.map((fruit)=>fruit.toUpperCase())
console.log(fruitUpperCase)

const nums = [4, 9, 16, 25, 36 ];
const sqrtArr =  nums.map((num)=> Math.sqrt(num))
console.log(sqrtArr)

const prefixFruits = ["apple", "banana", "kiwi", "orange", "grape"];
const fruitUpgrade = prefixFruits.map((a)=> `fruit-${a}`)
console.log(fruitUpgrade)

const numbersArray = [1, 2, 3, 4, 5];
const addTenToArray = numbersArray.map((a)=>a+10)
console.log(addTenToArray)

const numsArray = [1, 2, 3, 4, 5];
const addSquaretoNum = numsArray.map((a)=>(a*a)+a)
console.log(addSquaretoNum)

const numsArr = [-5, 3, -8, 12, -1, 6];
const positive = numsArr.map((a)=> a < 0 ? a-a-a : a)
console.log(positive)

const phrases = ["Hello", "How are you", "Goodbye"];
const addSymbol =  phrases.map((a)=>`${a}!`)
console.log(addSymbol)

const wordsa = ["apple", "banana", "kiwi", "orange", "grape"];
const thirdCapatil = wordsa.map((a)=>`${a.slice(0,2)+a.charAt(2).toUpperCase()+a.slice(3)}`)
console.log(thirdCapatil)