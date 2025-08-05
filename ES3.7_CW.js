// temeplete Litrels

//a function to concinate Strings

const createMassage = (item ,quantity) => {
  return `you have the ${quantity} ${item}${quantity > 1 ? "s":""}`
}
console.log(createMassage("apple",3))
console.log(createMassage("Guava",1))

//function to create URL
const generateURL =(endpoint , params)=>{
  return `https://api.example.com/${endpoint}?${params}`
}
console.log(generateURL("users" ,"params=1&limit=10"))