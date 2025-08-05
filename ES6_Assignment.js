console.log("Program 1 : ")
const concatenateStrings=(...str)=>{let s = ""; for(let i in str){s+=str[i]+" "} return s }
console.log(concatenateStrings("Hello", "world", "!")); 
console.log(concatenateStrings("JavaScript", "is", "fun", "to", "learn.")); 
console.log("Program 2 : ")
const mergeArrays=(arr1,arr2)=>[...arr1,...arr2]

console.log(mergeArrays([1, 2, 3], [4, 5, 6]));
console.log(mergeArrays(["a", "b"], ["c", "d", "e"]));
console.log("Program 3 : ")
const concatenateWithSeparator =(...str)=>{
  let res =""
  for(let i in str){
    if(i!=0  )
      
    res+=str[i]+`${(i!=str.length-1)?str[0]:""}`
  }
  return res
}
console.log(concatenateWithSeparator('-', 'apple', 'orange', 'banana'));
console.log(concatenateWithSeparator(', ', 'red', 'green', 'blue', 'yellow'));       
console.log("\nProgram 4 : ")
const extractObjectValues =(obj)=>{
  let {name ,age} =obj
  return `Name : ${name} , Age : ${age}`
}
console.log(extractObjectValues({ name: "Alice", age: 25 }));
console.log(extractObjectValues({ name: "Bob", age: 30 }));

console.log("\nProgram 5 : ")
const extractArrayValues =(arr)=>{
  const [a,b,c] = arr
  return `Values : ${a} , ${b} , ${c}`
}
console.log(extractArrayValues([1, 2, "Hello", 3]));
console.log(extractArrayValues(["apple", "orange", "banana"]));

console.log("\nProgram 6 : ")
const extractNestedValues=(obj)=>{
  const {data :{firstName,lastName,age}} =obj
  return `${firstName} ${lastName} will be ${age+5} years old in five years.`
}
console.log(extractNestedValues({data: { firstName: "Priya", lastName: "Gupta", age: 20 }}));
console.log(extractNestedValues({data: { firstName: "John", lastName: "Doe", age: 25 }}));
console.log("\nProgram 7 : ")
const printInfo = ({ name: { firstName: first, lastName: last }, department: dept }) => {
  return `${first} ${last} works in ${dept} department.`;
};

console.log(printInfo({ name: { firstName: "John", lastName: "Doe" }, department: "IT" }));
console.log(printInfo({ name: { firstName: "Alice", lastName: "Smith" }, department: "Legal" }));

console.log("\nProgram 8 : ")
const printUserDetails = ({ username = "anonymous", post = "Hello World!" }) => {
  return `${username} posted "${post}"`;
};

console.log(printUserDetails({ name: "John", username: "john", post: "Hello this is John. I am from England." }));
console.log(printUserDetails({}));


console.log("\nProgram 9 : ")
const checkEvenOdd = (num) => `${num} is ${num % 2 === 0 ? "an even number." : "an odd number."}`;
console.log(checkEvenOdd(8));
console.log(checkEvenOdd(15));



console.log("\nProgram 10 : ")
const checkDiscountEligibility = (amount, isPremium) => `${(amount > 100 && isPremium) ? "You are eligible for a 10% discount." : "You are eligible for a 5% discount."}`;
console.log(checkDiscountEligibility(120, true));
console.log(checkDiscountEligibility(90, false));


console.log("\nProgram 11 : ")
const mergeObjects = (obj1, obj2) => ({ ...obj1, ...obj2 });
const object1 = { name: 'Alice', age: 30 };
const object2 = { city: 'London', country: 'UK' };
console.log(mergeObjects(object1, object2));


console.log("\n\nProgram 12 : ")
const addKeyValuePair = (obj, key, value) => ({ ...obj, [key]: value });
const object = { name: 'Dave', age: 25 };
console.log(addKeyValuePair(object, 'city', 'New York'));

