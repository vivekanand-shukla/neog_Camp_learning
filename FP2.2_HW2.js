console.log("Program 1:");
const smartphones = [
  { brand: "iPhone", year: 2019, cameraResolution: 12.2 },
  { brand: "Samsung", year: 2021, cameraResolution: 13 },
  { brand: "Google Pixel", year: 2018, cameraResolution: 11 },
];
const newPhones = smartphones.filter(e => e.year >= 2020 && e.cameraResolution >= 12);
console.log(newPhones);

console.log("Program 2:");
const books = [
  { title: "The Da Vinci Code", year: 2003, pages: 454 },
  { title: "The Alchemist", year: 1988, pages: 197 },
  { title: "The Hunger Games", year: 2008, pages: 374 },
];
const newBooks = books.filter(e => e.year >= 2005 && e.pages <= 400);
console.log(newBooks);

console.log("Program 3:");
const students = [
  { name: "Alice", age: 20, gpa: 3.8 },
  { name: "Bob", age: 17, gpa: 3.2 },
  { name: "Charlie", age: 19, gpa: 3.9 },
];
const filteredStudents = students.filter(e => e.age >= 18 && e.gpa >= 3.5);
console.log(filteredStudents);

console.log("Program 4:");
const employees = [
  { name: "Emily", salary: 55000, hireYear: 2008 },
  { name: "David", salary: 48000, hireYear: 2012 },
  { name: "Grace", salary: 60000, hireYear: 2006 },
];
const filteredEmployees = employees.filter(e => e.salary >= 50000 && e.hireYear >= 2010);
console.log(filteredEmployees);

console.log("Program 5:");
const products = [
  { name: "Laptop", price: 1200, inStock: true },
  { name: "Headphones", price: 50, inStock: false },
  { name: "Smartphone", price: 800, inStock: true },
];
const filteredProducts = products.filter(e => e.price >= 100 || e.inStock === true);
console.log(filteredProducts);

console.log("Program 6:");
const movies = [
  { title: "Inception", year: 2010, rating: 8.8, genre: "Sci-Fi" },
  { title: "The Dark Knight", year: 2008, rating: 9.0, genre: "Action" },
  { title: "Avatar", year: 2009, rating: 7.8, genre: "Adventure" },
  { title: "The Dune", year: 2018, rating: 6.0, genre: "Action" },
];
const filteredMovies = movies.filter(e => e.year > 2010 && e.rating > 8.0 && e.genre !== "Action");
console.log(filteredMovies);

console.log("Program 7:");
const apartments = [
  { location: "Downtown", price: 1600, bedrooms: 2, safeNeighbourhood: true },
  { location: "Suburb", price: 1400, bedrooms: 1, safeNeighbourhood: false },
  { location: "City Center", price: 1800, bedrooms: 3, safeNeighbourhood: true },
];
const filteredApartments = apartments.filter(e => e.price >= 1500 && e.safeNeighbourhood === true && e.bedrooms >= 2);
console.log(filteredApartments);

console.log("Program 8:");
const products2 = [
  { name: "Laptop", price: 800, onlineAvailability: true, category: "Electronics" },
  { name: "Book", price: 20, onlineAvailability: false, category: "Literature" },
  { name: "Book", price: 40, onlineAvailability: false, category: "Classic" },
  { name: "Headphones", price: 60, onlineAvailability: true, category: "Electronics" },
];
const filteredProducts2 = products2.filter(e => e.price >= 50 && e.onlineAvailability === true && e.category === "Electronics");
console.log(filteredProducts2);

console.log("Program 9:");
const jobApplicants = [
  { name: "Alice", experienceYears: 4, englishProficiency: true, relevantDegree: true },
  { name: "Bob", experienceYears: 2, englishProficiency: false, relevantDegree: true },
  { name: "Charlie", experienceYears: 5, englishProficiency: true, relevantDegree: false },
];
const filteredApplicants = jobApplicants.filter(e => e.experienceYears >= 3 && e.englishProficiency === true && e.relevantDegree === true);
console.log(filteredApplicants);

console.log("Program 10:");
const restaurants = [
  { name: "Gourmet Grill", stars: 4.5, vegetarianOptions: true, location: "City" },
  { name: "Fast Noodles", stars: 3.8, vegetarianOptions: false, location: "Suburb" },
  { name: "Healthy Bites", stars: 4.2, vegetarianOptions: true, location: "City" },
  { name: "Chat Street", stars: 3.5, vegetarianOptions: false, location: "Suburb" },
];
const filteredRestaurants = restaurants.filter(e => e.stars >= 4 && e.vegetarianOptions === true && e.location === "City");
console.log(filteredRestaurants);

console.log("Program 11:");
const books2 = [
  { title: "The Da Vinci Code", year: 2003, rating: 8.6, genre: "Mystery" },
  { title: "To Kill a Mockingbird", year: 1960, rating: 8.3, genre: "Drama" },
  { title: "Gone Girl", year: 2012, rating: 9.0, genre: "Thriller" },
];
const filteredBooks2 = books2.filter(e => e.year >= 2000 && e.rating >= 7.5 && (e.genre === "Mystery" || e.genre === "Thriller"));
console.log(filteredBooks2);

console.log("Program 12:");
const employees2 = [
  { name: "David", experienceYears: 6, englishProficiency: true, department: "Engineering" },
  { name: "Emma", experienceYears: 4, englishProficiency: false, department: "Finance" },
  { name: "Alex", experienceYears: 7, englishProficiency: true, department: "Marketing" },
];
const filteredEmployees2 = employees2.filter(e => e.experienceYears >= 5 && e.englishProficiency === true &&( e.department === "Engineering" || e.department === "Marketing"));
console.log(filteredEmployees2);
