//restructuring 

//function to rename  parameters of an objects  using restructuring
const printPersonDetails =({name : personName ,age :PersonAge}) =>{
  console.log(`Person : ${personName} ,Age : ${PersonAge}`)
}
printPersonDetails({name:"Alice" ,age:25})
// function to rename properties in an array 
const printFruits = ([fruitName , fruitColor])=>{
  console.log(`fruit ${fruitName} is ${fruitColor} in color . `)
}
printFruits(["Apple" ,"Red"])
// function to print Some Book Details  using Restructuring 

const printBookInfo=({title : bookTitle ,auther :{name :autherName , nationality }})=>{
  console.log(`Book : ${bookTitle} , Auther :${autherName} Nationality  : ${nationality}`)
  
}
printBookInfo({title : "javaScript Basics" , auther : {name :"john Doe"  ,nationality :"American"} })

const displayPerson =({name : personName ="Bob" ,age: personAge = 28})=>{
  console.log(`Person name ${personName}, Person Age${personAge} `)
}
console.log(displayPerson({}))
