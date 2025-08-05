console.log("Program 1")
const car ={
  Brand : "Toyota",
  Model : "Corolla",
}

console.log("\nConsole.log,"+car.Brand)
console.log("\nProgram 1.2")
console.log("Model : ",car.Model)
console.log("\nProgram 1.3")
car.Brand ="Honda"
console.log("\nProgram 1.4")
console.log(car)
console.log("\nProgram 1.5")
console.log("properties of car object :")
car.year = 2022
car.color = "Blue"
for(let  i in car ){
  console.log(i,":",car[i])
}
console.log("\nProgram 2.0")
const citizen ={
  name:"Ramesh Kumar",
  age:30,
  occupation:"Retired",
}
console.log("\nProgram 2.1")
citizen.age =68
console.log("Updated age :",citizen.age)
console.log("\nProgram 2.2")
citizen.age +=2
console.log("Updated age  after adding two:",citizen.age)
console.log("\nProgram 2.3")
citizen.city ="Delhi"
console.log("Properties of citizen object :")
for(let i in citizen){
  console.log(i,":",citizen[i])
}
console.log("\nProgram 3.0")
const person ={
  name:"Vivek",
  age : 61
}
person.bp = "Normal"
if(person.bp=="Normal"&& person.age>60){
  console.log("Fit for Travel")
}else{
  console.log("Not fit for Travel")
}