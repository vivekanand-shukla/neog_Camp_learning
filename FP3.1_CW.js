const numbers = [1,2,3,4]
let sum = 0
for(let i=0;i<numbers.length;i++){
  sum =sum+numbers[i]
}
console.log(sum)
const sumOfNumbers =numbers.reduce((accumaulator ,currentValue) => {
  
  return  accumaulator+currentValue
}
  ,0)
console.log(sumOfNumbers)
//concanate into a single string
const stringArray = ["Hello"," world" ,"!"]
const combineString =stringArray.reduce((accumulator ,currentValue ) => accumulator +currentValue ,"")
console.log(combineString)
//find a maxium number in an array 
const numbesArray =[10,5,8,20,15]
const maxNumers = numbesArray.reduce((acc,cur)=> (cur>acc?cur:acc) ,numbesArray[0])
console.log(maxNumers)
//occurence of each word in an array

const fruits =["apple" ,"banana" ,"apple", "orange","Kivi" ,"Kivi"]
// output:  {apple:2,banana:1,orange:1 ,kivi:2}
const wordCounts = fruits.reduce((accumulator,currentValue)=>{
 accumulator[currentValue] =(accumulator[currentValue] || 0)+1
  return accumulator
},{})

console.log(wordCounts)


