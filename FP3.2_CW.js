console.log("Program 1 : ")
const data =[
  {key:"name" ,value:"john"},
  {key:"age" , value:25},
  {key:"city" ,value:"London"}
  
]
const transformData = data.reduce((acc,crr)=>{
  acc[crr.key] =crr.value
  return acc
},{})
console.log(transformData)




console.log("Program 2 : ")
const nestedArray = [[1,2],[3,4],[5,6]]
const flatenArray =nestedArray.reduce((acc,curr )=> acc.concat(curr),[])
console.log(flatenArray)
const students = [
  {name:"Alice" , grade:"A"},
  {name:"Bob" , grade:"B"},
  {name:"John" , grade:"C"},
  
]
console.log("Program 3 : ")
// [A,B,C]
const grades =students.reduce((arr,curr)=>{
  arr.push(curr.grade)
  return arr
},[])
console.log(grades)

