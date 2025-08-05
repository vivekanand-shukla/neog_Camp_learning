function calculateSalary(hoursWorked,HourlyRates){
  totalSalary = hoursWorked * HourlyRates
  return totalSalary
}
const a = 10
const b= 100
console.log("Program 1:")
console.log("Total Salary" ,calculateSalary(a,b))
console.log("\nProgram 2:")
function calculateBonus(hoursWorked,marks,salary){
  let bonus = 0
  if(hoursWorked>25 && marks>85){
    bonus = salary * 0.10
    return salary+bonus
  }else if(hoursWorked>15 || marks>75){
    bonus = salary * 0.05
    return salary+bonus
  }
  else{
    return salary
  }
}
console.log(calculateBonus(20, 80, 5000));
console.log("\nProgram 3 :")

function calculateFinalAmount(price1, quantity1,price2,quantity2){
  const totalPrice1 = price1 * quantity1
  const totalPrice2 = price2 * quantity2
  const totalPrice = totalPrice1 + totalPrice2
 
return totalPrice
  
}
console.log(calculateFinalAmount(200, 10, 500, 5));
console.log("\nProgram 4 :")
function calculateAllowance(age,isStudent,baseAllowence){
  if(age<18 && isStudent){
    return baseAllowence + 100
  }else if(age>=18 && age<=25 &&isStudent){
    return baseAllowence + 50
  }else{
    return baseAllowence
  }
}
const allowence = calculateAllowance(16, true, 500)
console.log("\nProgram 5 :")
console.log("allowence : ",allowence)
function calculateShoppingCost(totalWeight,country,bestCost){
  if(totalWeight<=1&&country==="Local"){
    return bestCost+10
  }else if(totalWeight>1 && country==="International"){
    return bestCost+20
  }else{
    return bestCost
  }
  
  }
 const ans = calculateShoppingCost(0.5, "Local", 50)

console.log("total cost according to weight "+ans)
