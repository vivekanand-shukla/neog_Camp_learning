console.log("Program 1 : ")
const students = [

  { name: "Alice", grade: 80 },

  { name: "Bob", grade: 65 },

  { name: "Charlie", grade: 90 },

];
const newStudent = students.filter((e)=> e.grade >70)
console.log(newStudent)
console.log("Program 2 : ")
const products = [

  { name: "Laptop", price: 1200 },

  { name: "Smartphone", price: 800 },

  { name: "Tablet", price: 500 },

];
const newproduct = products.filter(e => e.price >1000)
console.log(newproduct)
console.log("Program 3 : ")
const employees = [

  { name: "Alice", salary: 60000 },

  { name: "Bob", salary: 45000 },

  { name: "Charlie", salary: 70000 },

];
const a = employees.filter(e=> e.salary >50000 )
console.log(a)
console.log("Program 4 : ")
const movies = [

  { title: "Inception", rating: 8.8 },

  { title: "Interstellar", rating: 8.6 },

  { title: "The Dark Knight", rating: 9.0 },

];
const newMovies = movies.filter(e => e.rating > 7.0 )
console.log(newMovies)
console.log("Program 5 : ")
const cars = [

  { brand: "Toyota", year: 2018 },

  { brand: "Honda", year: 2019 },

  { brand: "Ford", year: 2010 },


];
const newCar = cars.filter(e => e.year > 2018 )
console.log(newCar)
console.log("Program 6 : ")
const students1 = [

  { name: "Alice", gpa: 3.8 },

  { name: "Bob", gpa: 3.2 },

  { name: "Charlie", gpa: 3.9 },

];

const newStudent1 = students1.filter((e)=> e.gpa >3.5)
console.log(newStudent1)
console.log("Program 7 : ")
const fruits = [

  { name: "Apple", pricePerPound: 1.5 },

  { name: "Banana", pricePerPound: 2.2 },

  { name: "Orange", pricePerPound: 1.8 },

];
const newFruit = fruits.filter((e)=> e.pricePerPound<2.0)
console.log(newFruit)
console.log("Program 8 : ")
const employees1 = [

  { name: "Alice", employed: true },

  { name: "Bob", employed: false },

  { name: "Charlie", employed: true },

];
const ab = employees1.filter((e)=> e.employed)
console.log(ab)
console.log("Program 9 : ")
const products3 = [

  { name: "Laptop", inStock: true },

  { name: "Smartphone", inStock: false },

  { name: "Tablet", inStock: true },

];
const prd = products3.filter((e)=> e.inStock)
console.log(prd)
console.log("Program 10 : ")
const laptops = [

  { brand: "Dell", screenSize: 14 },

  { brand: "HP", screenSize: 15.6 },

  { brand: "Lenovo", screenSize: 13 },

  { brand: "Acer", screenSize: 17 },

];
const newLaptop =  laptops.filter(e => e.screenSize >15)
console.log(newLaptop)


