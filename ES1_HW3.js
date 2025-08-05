const arr = [5, 12, 7, 25, 18, 3];

console.log('Progrm 1')
function printArray(array) {
  console.log(" Array:", array);
}
printArray(arr);


console.log('\nProgrm 2')
function addTen(array) {
  const newArr = [];
  for (let i = 0; i < array.length; i++) {
    newArr.push(array[i] + 10);
  }
  return newArr;
}
console.log("\nArray after adding 10 : ", addTen(arr));

console.log('\nProgrm 3')
function convertOddsEven(array) {
  let newArr =[]
  for (let i = 0; i < array.length; i++) {
    
    if (array[i] % 2 !== 0) {
        newArr[i] = array[i] + 1;
    } else{
        newArr[i] = array[i] ;
      
    }
     
    
  }
 return array
}
console.log("Array after converting even:", convertOddsEven(arr));

console.log('\nProgrm 4')

function divisibleByTwo(array) {
  const newArr = [];
  for (let i = 0; i < array.length; i++) {
    if (array[i] % 2 === 0) {
      newArr.push(array[i]);
    }
  }
  return newArr;
}
console.log("Array with numbers divisible by 2: after converting : ", divisibleByTwo(arr));

console.log('\nProgrm 5')

function sumTheArray(array) {
  let sum = 0;
  for (let i = 0; i < array.length; i++) {
    sum += array[i];
  }
  console.log("Sum of all numbers:", sum);
}
sumTheArray(arr);


console.log('\nProgrm 6')
function sumOddEven(array) {
  let Odd = 0;
  let Even = 0;
  for (let i = 0; i < array.length; i++) {
    if (array[i] % 2 === 0) {
      Even += array[i];
    } else {
      Odd += array[i];
    }
  }
  console.log("Sum of odd numbers:", Odd);
  console.log("Sum of even numbers:", Even);
}
sumOddEven(arr);
