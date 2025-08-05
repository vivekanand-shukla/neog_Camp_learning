// filter 
const number = [1,2,3,4,5,6,7,8,9]
const evenNumbers = number.filter(num=> num%2===0)
console.log(evenNumbers)
// console.log(number)
const words =["Apple" ,"Mango" ,"Banana" ,"Orange"]
const longWords = words.filter(word=> word.length>5)
console.log(longWords)
//get the array only with positive number
const numberArray = [2,-7,5,7,-8,-6,9]
const positiveNumberArray =numberArray.filter(num=> num>0)
console.log(positiveNumberArray)

//
const fruit =   ["apple" , "Kiwi" , "orange" ,"grapes", "mango"]
const fruitContainingA = fruit.filter(fruit=> fruit.includes("a"))
console.log(fruitContainingA)