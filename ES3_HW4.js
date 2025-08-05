console.log("Program 1 : ")
const sumAndDifference = (arr)=> {
  let [a,b] =arr
  let sum = a+b
  let difference = a-b
  return `Sum: ${sum}, Difference: ${difference}`;
}
console.log(sumAndDifference([5, 3])); 
console.log(sumAndDifference([10, 7])); 

console.log("Program 2 : ")
const extractFirstAndLast =(str)=> {
 const  [f] =str[0]
  const [l]= str[str.length - 1]
  return `First character: ${f}, Last character: ${l}`;
  
}
console.log(extractFirstAndLast("hello"));
 console.log(extractFirstAndLast("world")); 
console.log("Program 3 : ")

const calculateRectangleArea =(obj)=>{
  const {length , width} = obj
    return length * width
}
console.log(calculateRectangleArea({ length: 5, width: 3 }));

console.log(calculateRectangleArea({ length: 8, width: 4 }))

console.log("Program 4 : ")
const getFirstTwoColors =(arr)=>{
  const [first,second] =arr
  return `The First Two Colors are ${first} and ${second}`
}

console.log(getFirstTwoColors(["red", "blue", "green", "yellow"])); 
console.log(getFirstTwoColors(["orange", "purple", "pink"])); 
console.log("Program 5 : ")
const extractNestedInfo =(obj)=>{
  const {data:{name , age , country}} = obj
  return `${name} is ${age} years old and lives in ${country}`
}
console.log(extractNestedInfo({ data: { name: "John", age: 35, country: "USA" } }));

console.log(extractNestedInfo({ data: { name: "Emma", age: 28, country: "Canada" } }));

console.log("Program 6 : ")
const productAndDifference =(arr)=>{
  const [a,b,c] =arr
  return a*b-c
}
console.log(productAndDifference([5, 3, 5, 6]))
console.log(productAndDifference([10, 7, 35, 30]));
console.log("Program 7 : ")
const extractData =(obj)=>{
  const {product:{itemName ,description , manufacturingCountry}} =obj
  
 return `   Item name: ${itemName}, Description: ${description}, Manufacturing Country: ${manufacturingCountry}`
}
console.log(extractData({ id: 1, product: { itemName: "Pencil", description: "Extra Dark Pencil", manufacturingCountry: "USA" } }));

console.log(extractData({ id: 2, product: { itemName: "Sharpener", description: "Faber Castell Premium", manufacturingCountry: "Germany" } }));