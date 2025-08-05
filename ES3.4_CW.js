// Destructuring

// to extract elements from an array
const extractValuesarr = ([a,b,third]) => {
  // const [a,b,third] = arr
  console.log(a)
  console.log(b)
  console.log(third)
}
extractValuesarr([1,2,3])

// to extract properties from an object
const extractValuesobj = ({name,age,City}) => {
  // const {name,age,City} = obj
 console.log(`${name} is ${age} years old and lives in ${City}` )
}
extractValuesobj({name:"Alice",age:25,City:"Parice"})

const obj1 ={
  id:1,
  info :{
    title : "javaScript Basics ",
    discription : "Learn Fundamental"
    
  }
}
const getObjValues = (obj) =>{
  const {info:{title,discription}} =obj
  console.log(title)
  console.log(discription)
}
getObjValues(obj1)