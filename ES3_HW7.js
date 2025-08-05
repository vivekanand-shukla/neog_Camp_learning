console.log('Program 1')

const createPerson =(name,age)=>({name,age})
console.log(createPerson("Alice",25))
console.log(createPerson("Bob", 30));
console.log('Program 2')
const createFruit=(name="Apple",color="red")=>({name,color})
console.log(createFruit());
console.log(createFruit("Banana", "Yellow"))
console.log('Program 3')
const createBookObj =(title,auther,genre)=>({title,auther,genre})
console.log(createBookObj("The Great Gatsby", "F. Scott Fitzgerald", "Classic"));
console.log(createBookObj("The Beatles Anthology", "The Beatles", "Music"));
console.log('Program 4')
const createBook =( bookName= "The Hitchhiker's Guide to the Galaxy", author= "Douglas Adams")=>({bookName,author})
console.log(createBook());
console.log(createBook("A Suitable Boy", "Vikram Seth"));
console.log('Program 5')
let aaloo = 1;
let bhaaloo = 2;
const func=(aaloo,bhaaloo)=>({aaloo,bhaaloo})
console.log(func(aaloo,bhaaloo))
console.log('Program 6')
const calculateArea=(length , width)=>({length,width,area:length*width})
console.log(calculateArea(5, 8));
console.log('Program 7')
const printObjOfArrays =(arr1,arr2)=>({arr1,arr2})
  console.log(printObjOfArrays([1, 2, 3], ["a", "b"]));
console.log('Program 8')
const createTriangle=(side1,side2,side3)=>({side1,side2,side3,perimeter:side1+side2+side3}) 
console.log(createTriangle(3, 4, 5));
console.log('Program 9')
const createPoint=(x,y)=>({x,y})
console.log(createPoint(3, 7));
console.log('Program 10')
const createEmail =(username,domain)=>({username,domain,fullAddress:username+'@'+domain})
console.log(createEmail("john.doe", "example.com"));