const resExample =(a,b, ...r)=>{
  console.log(a)
  console.log(b)
  console.log(r)}
  resExample(2,3,4,5,6)
const concaneteString = (...res )=>console.log( res.join(" ") ) 
console.log(concaneteString("javaScript", "is", "fun"))
const countArgs=(...args)=>{
  console.log(args.length)
}
  countArgs(1,2,3,4)
  countArgs(1,2)