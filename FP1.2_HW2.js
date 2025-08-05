console.log("program 1:")

const students = [

  { name: "Alice", score: 85 },

  { name: "Bob", score: 55 },

  { name: "Charlie", score: 75 },

];
const isPassedStudent = students.map((std)=>({name:std.name,score:std.score,passed:(std.score>=60)}) )
console.log(isPassedStudent)
console.log("program 2:")

const songs = [

  { title: "Bohemian Rhapsody", duration: 367 },

  { title: "Hotel California", duration: 420 },

  { title: "Stairway to Heaven", duration: 482 },

];

songsInMinuteDuretion = songs.map((s)=> ({title:s.title, duration: s.duration/60}))

console.log(songsInMinuteDuretion)
console.log("program 3:")
const employees = [

  { name: "Alice", salary: 50000 },

  { name: "Bob", salary: 60000 },

  { name: "Charlie", salary: 70000 },

];
const monthelyIncome = employees.map((emp)=> ({name:emp.name , salary : emp.salary , annualIncome:emp.salary*12}))
console.log(monthelyIncome)
console.log("program 4:")
const newStudents = [

  { name: "Alice", age: 22 },

  { name: "Bob", age: 17 },

  { name: "Charlie", age: 25 },

];

const isAdult = newStudents.map((nS)=> ({name:nS.name ,age :nS.age ,classification:nS.age>=18 ? "adult" :"minor"}))
console.log(isAdult)
console.log("program 5:")
const employees1 = [

  { name: "Emily", salary: 60000 },

  { name: "David", salary: 45000 },

  { name: "Grace", salary: 75000 },

];
const add$ToSalary = employees1.map((emp)=>({name: emp.name ,salary:"$"+emp.salary}))
console.log(add$ToSalary)
console.log("program 6:")
const products = [

  { name: "Laptop", price: 1200 },

  { name: "Headphones", price: 50 },

  { name: "Smartphone", price: 800 },

];

const isAffordableProduct = products.map((a)=>({name:a.name,label:a.price<=100?"affordable" :"expensive"}))
console.log(isAffordableProduct)
console.log("program 7:")
const books = [

  { title: "The Catcher in the Rye", year: 1951 },

  { title: "Harry Potter and the Sorcerer's Stone", year: 1997 },

  { title: "The Hunger Games", year: 2008 },

];
const bookCatogory = books.map((a)=>({title:a.title , category:a.year>=2000?"modern":"classic"}))
console.log(bookCatogory)
console.log("program 8:")
const developers = [

  { name: "John", hourlyRate: 40, hoursPerWeek: 30 },

  { name: "Lisa", hourlyRate: 50, hoursPerWeek: 35 },

  { name: "Mike", hourlyRate: 45, hoursPerWeek: 40 },

];
const annualSalaryOfDev = developers.map((a)=>({name:a.name ,annualIncome: a.hourlyRate *a.hoursPerWeek*50}))
console.log(annualSalaryOfDev)
console.log("program 9:")
const salesReps = [

  { name: "David", monthlyCommission: 8000 },

  { name: "Helen", monthlyCommission: 10000 },

  { name: "Ivan", monthlyCommission: 6000 },

];
const annualSalary = salesReps.map((a)=>({name:a.name, annualIncome :(a.monthlyCommission )*12+50000}))
console.log(annualSalary)
console.log("program 10:")

const students1 = [

  { name: "Alice", score: 85 },

  { name: "Bob", score: 60 },

  { name: "Charlie", score: 92 },

];
function getGrade(score) {
  if (score >= 90) return "A";
  else if (score >= 80) return "B";
  else if (score >= 70) return "C";
  else if (score >= 60) return "D";
  else return "F";
}


const gradedStudents = students1.map(s => ({
  name: s.name,
  grade: getGrade(s.score)
}));
console.log(gradedStudents)

