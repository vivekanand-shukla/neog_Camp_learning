console.log("Program 1 : ")
const stationeryWords = ["pen", "notebook","eraser","notebook", "pencil","notebook","pencil",]
const lengthOfStrings = stationeryWords.reduce((a,c)=> a+c.length ,0)
console.log(lengthOfStrings)
console.log("Program 2 : ")
const numbersArray = [1, 2, 3, 4, 5, 6]
const sumOfAllEvenNumbers = numbersArray.reduce((acc ,c)=> c%2===0?acc+c:acc,0)
console.log(sumOfAllEvenNumbers)
console.log("Program 3 : ")
const numsArr = [11, 22, 32, 14, 15, 62, 17, 18, 29, 10]
const totalOddNo = numsArr.reduce((acc ,c)=> c%2!==0?++acc:acc,0)
console.log(totalOddNo)
console.log("Program 4 : ")
const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9]
const numsArray=nums.reduce((a,c)=>{
  // a.odd = c%2===1?( a.odd || 0 ) + 1:a.odd
  // a.even = c%2===0?( a.even || 0 ) + 1:a.even

  a["even"] = c%2===0?( a["even"] || 0 ) + 1:a["even"]
  a["odd"] = c%2===1?( a["odd"] || 0 ) + 1:a["odd"]

  
  // if(c%2===1){
  //   a.odd =( a.odd || 0 )+1
  // }else{
  //    a.even =( a.even || 0 )+1
  // }
  return a
},{})
console.log(numsArray)

console.log("Program 5 : ")
const allNumns = [1, 2, -3, 4, 5, -6, 7, -8, -9, 12]
const numsArray2=allNumns.reduce((a,c)=>{
  

  a["pos"] = c>=0?( a["pos"] || 0 ) + 1:a["pos"]
  a["neg"] = c<0?( a["neg"] || 0 ) + 1:a["neg"]


  return a
},{})
console.log(numsArray2)

console.log("Program 6 : ")
const numPositive = [-2, 3, 4, 0, -5, 6]
const nagativeProduct = numPositive.reduce((a,c)=> c<0 ?a*c:a,1)
console.log(nagativeProduct)
console.log("Program 7 : ")
const wordsCaps = ["reduce", "method", "needs", "a", "lot", "of", "practice"]
const upperword = wordsCaps.reduce((a,c)=> a + c.toUpperCase()+" " ,"")
console.log(upperword)
console.log("Program 8 : ")
const allNumsArr = [1, 2, -3, 4, 5, -6, 7, -8, -9, 12]
const b= allNumsArr.reduce((a,c)=>{
  if(c>=0&& c%2===0){
    a.posEven = (a["posEven"] || 0)+1
  }else{
    a.others = (a["others"] || 0)+1
    
  }
  return a
} ,{})
console.log(b)
console.log("Program 9 : ")
const numbersArr = [1, -2, -3, 4, -5, 6, 7, -9, 12, 11]
const sumOfAllNagativeOddNumbers = numbersArr.reduce((a,c)=> (c<0&&c%2=== -1 )? a+(c ):a ,0)
console.log(sumOfAllNagativeOddNumbers)
console.log("Program 10 : ")
const letters = ["a", "l", "p", "h", "a", "b", "e", "t"]
const str = letters.reduce((a,c)=>a+c ,"")
console.log(str)