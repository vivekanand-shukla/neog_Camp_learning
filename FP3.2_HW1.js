const data = [

  {key: "item", value: "Pencil"},

  {key: "price", value: 250},

  {key: "inStock", value: true}

]
const a = data.reduce((a,c)=> {   a[c.key] =c.value 
return a } 
 ,{})
console.log(a)
const students = [

  {item: "Pen", color: "blue"},

  {item: "Pen", color: "black"},

  {item: "Pen", color: "red"},

]
const b = students.reduce((a,c)=>{
  a.push(c.color)
  return a;         },[])
console.log(b)

const countries = [

  { item: "Car", manufacturingCity: "New York" },

  { item: "Car", manufacturingCity: "Los Angeles" },

  { item: "Car", manufacturingCity: "Chicago" },

];
const c = countries.reduce((a,c)=>{
  a.push(c.manufacturingCity)
  return a;         },[])
console.log(c)

const groceryItems = [

  { item: "Fruit", name: "Apple" },

  { item: "Fruit", name: "Banana" },

  { item: "Fruit", name: "Orange" },

];
const d = groceryItems.reduce((a,c)=>{
  a.push(c.name)
  return a;},[])
console.log(d)

const details = [

  { key: "category", value: "Electronics" },

  { key: "rating", value: 4.5 },

  { key: "available", value: true },

];
const e =  details.reduce((a,c)=> {
 a[c.key]  =c.value
  return a
},{})
console.log(e)
