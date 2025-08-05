const logFirstAndRest=(a,...arg)=>{
console.log("First : ",a)
console.log("Rest : ",arg)
}


logFirstAndRest(1, 2, 3, 4, 5)

const logFirstAndSecond=(a,b,...arg)=>{
  console.log("First : ",a)
  console.log("Second : ",b)
  console.log("Rest : ",arg)
}
logFirstAndSecond(12, 22, 33, 44, 55)
const calculateProduct=(...args)=>{
  let product = 1
  for (let i = 0; i < args.length; i++) {
    product *= args[i]
  }
  return product
}



console.log(calculateProduct(2, 3, 4));
console.log(calculateProduct(5, 2, 1, 3));

const createSentence =(...args)=>{
  
  let sentence = args.join(" ")
  return sentence
}

 console.log(createSentence("JavaScript", "is", "awesome"));


const findSum =(a, ...args)=>{
  let sum = 0
  for (let i = 0; i < args.length; i++) {
    sum += args[i]
  }
  console.log(a,sum)
}
findSum("Sum of Numbers: ", 2, 4, 6, 8, 10); 

const containsValue =(a , ...args)=>{
  for (let i = 0; i < args.length; i++) {
    if (args[i] === a) {
      return true
    }
  }
  return false
}
 console.log(containsValue(3, 1, 2, 3, 4));
 console.log(containsValue("apple", "banana", "orange"));


const calculateAverage = (...args) => {
  let sum = 0;
  for (let i = 0; i < args.length; i++) {
    sum += args[i];
  }
  return sum / args.length;
}
console.log(calculateAverage(10, 5, 15));
console.log(calculateAverage(2, 4, 6, 8))