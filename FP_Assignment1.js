
const numsArray = [10, 5, 8, 4, 6];
const squareSubtract = numsArray.map(e=> e-(e*e))
console.log(squareSubtract)
const numbsArray = [3, -2, -5, 12, 8, -4, 7];

const result = numbsArray.map(n =>n<0?n-(2*n):n );
console.log(result)
const sentencesArray = [

  "JavaScript is a powerful programming language.",

  "Web development involves frontend and backend technologies.",

  "Coding is a skill that can be learned and mastered over time.",

];

const a = sentencesArray.map(a=>{
 const b = a.split(" ").length
  return a  +b
})
console.log(a)

const cars = [

  { brand: "Toyota", model: "Camry" },

  { brand: "Honda", model: "Accord" },

  { brand: "Ford", model: "Mustang" },

];
let b = cars.map(a=> a.brand)
console.log(b)

const movies = [

  { title: "Inception", genre: "Sci-Fi" },

  { title: "The Shawshank Redemption", genre: "Drama" },

  { title: "The Dark Knight", genre: "Action" },

];
let c = movies.map(a=> a.genre)
console.log(c)

const furniture = [

  { type: "Sofa", width: 200, height: 80 },

  { type: "Table", width: 120, height: 60 },

  { type: "Chair", width: 50, height: 45 },

];
const d = furniture.map(a => ({
  type: a.type,
  width: (a.width + (a.width * 0.1)).toFixed(1),
  height: (a.height + (a.height * 0.1)).toFixed(1) 
}));
console.log(d)


const products = [
  { name: "Laptop", price: 1200 },
  { name: "Smartphone", price: 800 },
  { name: "Headphones", price: 50 },
  { name: "Camera", price: 300 },
];

const updatedProducts = products.map(product => ({
  ...product,
  affordable: product.price <= 100
}));

console.log(updatedProducts);
const numbers = [12, 7, 15, -8, 22, -10, 5, 13, -18];

const evenNegatives = numbers.filter(num => num < 0 && num % 2 === 0);

console.log(evenNegatives);

const students = [
  { name: "Alice", score: 85, activeParticipant: true, club: "Math" },
  { name: "Bob", score: 55, activeParticipant: false, club: "History" },
  { name: "Charlie", score: 75, activeParticipant: true, club: "Science" },
];

const f = students.filter(s =>
  s.score > 70 &&
  s.activeParticipant &&
  (s.club === "Math" || s.club === "Science")
);

console.log(f);
const words = ["apple", "banana", "kiwi", "grape", "pear", "orange", "strawberry"];

const f1 = words.filter(word =>
  word.includes('a') && word.length > 5
);

console.log(f1);



