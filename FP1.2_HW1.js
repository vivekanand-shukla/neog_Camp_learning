console.log("Program  1:")
const books = [

  { title: "The Catcher in the Rye", author: "J.D. Salinger" },

  { title: "To Kill a Mockingbird", author: "Harper Lee" },

  { title: "1984", author: "George Orwell" },

];
let title = books.map((book)=>book.title)
console.log(title)
console.log("Program  2:")
const fruits = [

  { name: "apple", color: "red" },

  { name: "banana", color: "yellow" },

  { name: "kiwi", color: "brown" },

];
let upperCF =fruits.map((fruit)=>({name:fruit.name.toUpperCase() ,color: fruit.color}))
console.log(upperCF)

console.log("Program 3:")
const employees = [

  { name: "Alice", salary: 50000 },

  { name: "Bob", salary: 60000 },

  { name: "Charlie", salary: 70000 },

];
const increaseSalaryBy10 =employees.map((emp)=>({name:emp.name ,salary:emp.salary+( (emp.salary/100)*10)}))
console.log(increaseSalaryBy10)
console.log("Program  4:")
const products = [

  { name: "Laptop", price: 1000 },

  { name: "Smartphone", price: 500 },

  { name: "Headphones", price: 100 },

];
const discountedProduct = products.map((pr)=>({name:pr.name , price : pr.price -((pr.price/100)*20)}))
console.log(discountedProduct)
console.log("Program  5:")
const cities = [

  { name: "New York", temperature: 25 },

  { name: "Los Angeles", temperature: 30 },

  { name: "Chicago", temperature: 20 },

];
const faranheight = cities.map((cts)=>({name:cts.name ,temperature :((cts.temperature)*(9/5)+32)}))
console.log(faranheight)
console.log("Program  6:")
const teachers = [

  { name: "Olivia", monthlySalary: 4500 },

  { name: "Paul", monthlySalary: 5500 },

  { name: "Rachel", monthlySalary: 5000 },

];
const teachersAnnualSalary = teachers.map((t)=>({name:t.name, annualIncome : t.monthlySalary*12+500}))
console.log(teachersAnnualSalary)
console.log("Program  7:")
const countries = [

  { name: "USA", population: 331000000, landArea: 9833517 },

  { name: "India", population: 1393000000, landArea: 2973190 },

  { name: "Brazil", population: 213993437, landArea: 8515767 },

];

const countriesDensity = countries.map((cnt)=>({name: cnt.name , populationDensity :(cnt.population/cnt.landArea).toFixed(2) }))
console.log(countriesDensity)