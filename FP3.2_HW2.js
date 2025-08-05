

const productInfo = [

  { key: "name", value: "Laptop" },

  { key: "price", value: 12000 },

  { key: "brand", value: "Dell" },

];
const a = productInfo.reduce((a,c)=>{
  
  a[c.key] = c.value
  return a
},{} )
console.log(a)
const colleges = [

  { item: "Book", university: "Harvard" },

  { item: "Book", university: "MIT" },

  { item: "Book", university: "Stanford" },

];
const b= colleges.reduce((a,c)=>{
  a.push(c.university)
  return a
},[])
console.log(b)

const userPreferences = [

  { key: "theme", value: "Dark Mode" },

  { key: "fontSize", value: 16 },

  { key: "notifications", value: true },

];
const c = userPreferences.reduce((a,c)=>{
   a[c.key] = c.value
  return a;
},{})
console.log(c)
const continents = [

  { key: "Asia", country: "India" },

  { key: "Europe", country: "France" },

  { key: "North America", country: "USA" },

];
const d = continents.reduce((a,c)=>{
   a[c.key] = c.country
  return a;
},{})
console.log(d)

const information = [

  { key: "city", value: "New York" },

  { key: "population", value: 8398748 },

  { key: "area", value: 468.9 },

];
const e = information.reduce((a,c)=>{
   a[c.key] = c.value
  return a;
},{})
console.log(e)