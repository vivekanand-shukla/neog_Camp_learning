console.log("Program 1 : ")
const nums = [12, 5, 20, 8, 15, 30];
const numGraterThen =nums.filter(num=>num>10)
console.log(numGraterThen)
console.log("Program 2 : ")
const words = ["hello", "world", "apple", "orange", "banana"];
const strOInclude =words.filter(word =>word.includes('o'))
console.log(strOInclude)
console.log("Program 3 : ")
const numbers = [2, 3, 4, 5, 6, 7, 8, 9, 10];
const isPrimeNum = numbers.filter(num => {
 
  for (let i = 2; i <= num/2; i++) {
    if (num % i === 0) return false;
  }
  return true;
})
console.log(isPrimeNum)
console.log("Program 4 : ")
const threeMultiples = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const isnot3multiple = threeMultiples.filter(num => num%3 !=0)
console.log(isnot3multiple)
console.log("Program 5 : ")
const numbs = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const not2and3 = numbs.filter(num =>( num%3 !=0 && num%2 !=0))
console.log(not2and3)
console.log("Program 6 : ")
const words1 = ["APPLE", "banana", "KIWI", "ORANGE", "GRAPE"];
const upperCaseString =words1.filter(word => {  
  if(word === word.toUpperCase()){
    return word
  }
                                             
                                             })
console.log(upperCaseString)
console.log("Program 7 : ")
const wordsY = ["happy", "sad", "sunny", "cloudy", "rainy"];
const wordswithy= wordsY.filter((e)=> e[e.length-1] != 'y')
console.log(wordswithy)

console.log("Program 8 : ")
const nums2 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const is23multiple = nums2.filter(num => (num%3 ===0&&  num%2 ===0))
console.log(is23multiple)
console.log("Program 9 : ")
const feelingWords = ["happy", "sad", "sunny", "cloudy", "rainy"];
const yu =feelingWords.filter(a=> (a.includes('u','y')))
console.log(yu)
console.log("Program 10 : ")

const newNums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const mOf5_3 = newNums.filter((num)=> (num%5 ===0||  num%3 ===0))
console.log(mOf5_3)
