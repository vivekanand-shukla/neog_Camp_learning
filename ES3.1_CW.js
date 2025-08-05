//Default parameter

// write an arrow function with Default parameter to add two numbers

const addNumber = (a,b=1)=>{
  return a+b
  
}
console.log(addNumber(2))

const mulNumber = (a,b=1)=>{
  return a*b

}
console.log(mulNumber(2,2))
const concatenateString = (str1="neoGrammer", str2 = "Hello  ") => str2 + str1
console.log(concatenateString("bob"))
console.log(concatenateString())

const addThreeNumbe=(a,b,c=3)=>{
  return a+b+c
}
console.log(addThreeNumbe(1,2))