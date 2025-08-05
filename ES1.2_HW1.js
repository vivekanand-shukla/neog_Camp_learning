const isBirthday = true
let age = 15
if(isBirthday){
  age++
}
console.log("Program 1: ")
console.log("current age:",age)
console.log("\n")

// your code here
const ticketPrice = 100;
const passengerAge = 61;
let discountedPrice = 0;
if(passengerAge > 60){
  discountedPrice = ticketPrice -  (ticketPrice * 0.15);
}

console.log("Program 2: ")
if (passengerAge > 60) {
  console.log(`Ticket price for age greater than 60: ${discountedPrice}`);
} else {
  console.log(`Ticket price for age less than or equal to 60: ${ticketPrice}`);
}
console.log("\n");

console.log("Program 3: ")
const num1 = 10;
const num2 = 20;
const num3 = 15;
if(num3>num1 && num3>num2){
  console.log("num3 is the largest number")
}else{
  console.log("num3 is not the largest number")
}
console.log("\nProgram 4: ")
const sharee = 500
const kurti =300
const jeans = 900
const shoes = 400
 const totalPrice = sharee + kurti + jeans + shoes
let DileveryChargeStatus ;
if(totalPrice > 1999){
  DileveryChargeStatus ="Dilevery charges : No Dilevery Charges"
}else{
    DileveryChargeStatus ="Dilevery charges : 99"
  
}
console.log(`shoppping Cart : \n----------------\nItem Sharee ,Price : ${sharee}\nItem Kurti ,Price : ${kurti}\nItem Jeans ,Price : ${jeans}\nItem Shoes ,Price : ${shoes}\n----------------\n${DileveryChargeStatus} \n----------------\n Total Price : ${totalPrice}`)

  
console.log("\nProgram 4: ")
const number = 5
if(number>0){
  console.log("The Number is positive")
}else if(number<0){
  console.log("The Number is Negative")
  
}else {
  console.log("The Number is Zero")
}
console.log("\nProgram 6: ")
const marks1 = 85
const marks2 = 90
const marks3 = 78
const student1="Rahul"
const student2="Priya"
const student3="Tina"
if(marks1>marks2 && marks1>marks3){
  console.log(`${student1} has the highest marks`)
}else if(marks2>marks1 && marks2>marks3){
  console.log(`${student2} has the highest marks`)
}else{
  console.log(`${student3} has the highest marks`)
}