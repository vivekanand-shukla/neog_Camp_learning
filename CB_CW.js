// function greetUser(username , callback ){
//   let massage = "good Morning  " +username
//   callback(massage)
// }
// function logMassage (m){
//   console.log(m)
  
// }

// greetUser("Alice" ,logMassage)

const greetUser =(username , callback )=>{
  let massage = "good Morning  " +username
  callback(massage)
}
const logMassage =(m)=>{
  console.log(m)
}
greetUser("Alice" ,logMassage)
