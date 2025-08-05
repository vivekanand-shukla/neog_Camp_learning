// multiply array by two
const numbers =[1,2,3,4,5]
const numbersMultipliedByTwo = numbers.map((num)=>num *2)
console.log(numbersMultipliedByTwo)


//Doubling the Array
const numberArray =[2,4,5,6]
const doubleNumberInArray =numberArray.map((num)=> num*num)
console.log("Doubled array : ",doubleNumberInArray)


//Capatilize  first character of each fruit 
const wordsArray  = ["apple" , "mango" , "orange" , "graps"]
const capatilize = wordsArray.map((word)=>word.charAt(0).toUpperCase()    + word.slice(1))
console.log(capatilize)

//Chage number array to string 
const numaricArray =[1,2,3,4,5]  
const stringArray = numaricArray.map((num)=>num.toString())
console.log("String Array : " ,stringArray)