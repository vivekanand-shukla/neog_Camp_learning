console.log("Program 1 : ")
const printTemperature=({location:Location ,temperature : Temperature})=>{
 return`  Location: ${Location}, Temperature: ${Temperature} degree celsius`
  
}
console.log(printTemperature({ location: "New York", temperature: 15 }));

console.log(printTemperature({ location: "London", temperature: 10 }));

console.log("Program 2 : ")
const printFruit=({fruitName : FruiteName ,fruitColor: FruitColor ,inStock:Aviaklable})=>`Fruit Name: ${FruiteName}, Fruit Color: ${FruitColor}, Available: ${Aviaklable}`
console.log(printFruit({ fruitName: "Apple", fruitColor: "Red", inStock: true }));

console.log(printFruit({ fruitName: "Grapes", fruitColor: "Green", inStock: false }));
console.log("Program 3 : ")
const printStudentScores=([name,hindi,math,evs])=>`Student: ${name}, Scores: ${hindi}, ${math}, ${evs}`
console.log(printStudentScores(["Alice", 90, 85, 95]));
console.log(printStudentScores(["Bob", 80, 75, 85]));
console.log("Program 4 : ")
const printProductDetails =({name:Product ,price : Price})=>` Product: ${Product}, Price: $${Price}`
console.log(printProductDetails({ name: "Laptop", price: 899 }));
console.log(printProductDetails({ name: "Phone", price: 599 }));
console.log("Program 5 : ")
const printPersonDetails =({name :Name ="Anonymous" ,age:Age="Unknown"})=>` Name: ${Name}, Age: ${Age}`
console.log(printPersonDetails({ name: "John", age: 30 }));
console.log(printPersonDetails({}));
console.log("Program 6 : ")
const printCityPopulation=([city,{population:Population ,country : Country}])=>`City: ${city}, Population: ${Population}, Country: ${Country}`
console.log(printCityPopulation(["New York", { population: 8623000, country: "USA" }]));

console.log(printCityPopulation(["Tokyo", { population: 37833000, country: "Japan" }]));
console.log("Program 7 : ")
const printCarDetails=([Name ,{model:Model,price:Price}])=>{
  return `Name: ${Name}, Model: ${Model}, Price: Rs. ${Price}`
}
console.log(printCarDetails(["All-Terrain SUV", { model: "SUV", price: 4500000 }]));
console.log(printCarDetails(["GreenDrive Electric", { model: "Electric", price: 500000 }]));