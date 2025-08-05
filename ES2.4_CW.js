// Arrow function to return sum of all number in an array
const calculateSum = (numArray)=> {
  let sum = 0 
  for(let i= 0; i<numArray.length ;i++){
    sum += numArray[i]
  }
  return sum;
}
console.log(calculateSum([1, 2, 3, 4, 5]))
// Arrow function to reverse a string
const reverseString = str => {
  let reversedString = ""
  for(let i = str.length-1;  i>=0;i--){
    reversedString = reversedString + str[i]
    
  }
  return reversedString;
}
console.log(reverseString("Hello"))