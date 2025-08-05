// // spread oprator 



// //Dublicate an array 

let numbersArray = [1,2,3]
let newNumbersArray = [...numbersArray]
newNumbersArray.push(4)

console.log(newNumbersArray)
console.log("Original Array : "+numbersArray)

const dublicateArray = (arr) => [...arr]
console.log(dublicateArray(["apple", "banana", "orange"]))

const addNewElement = (arr,e)=>[...arr ,e]
console.log(addNewElement(["Kivi", "Orange"],"Apple"))

//combining two arrays
const CombineArrays = (arr1,arr2)=>[...arr1,...arr2]
console.log(CombineArrays([11,12,13],[14,15,16]))

//copy an array of Objects 
// adding property to the objects 
const copyObjects = (obj,key,value)=>({...obj,[key]:value})
console.log(copyObjects({name:"Alice",age:20} ,"favColor","Blue"))

