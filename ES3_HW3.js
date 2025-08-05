


console.log("Program 1 : ")
const dublicateArry = (arr ,a)=>[...arr ,a]
console.log(dublicateArry(["apple" , "orange" ],"banana"))
console.log("Program 2 : ")
const copyAndAdd =(arr ,a) => [...arr ,a]

 console.log(copyAndAdd([10, 20], 30));
console.log("Program 3 : ")
const mergeArrays =(arr1,arr2)=> [...arr1,...arr2]
console.log(mergeArrays([10, 20], [30, 40, 50]));

console.log("Program 4 : ")

const mergeNameArrays =(arr1,arr2)=>[...arr1,...arr2 ]

console.log(mergeNameArrays(["Alice", "Bob"], ["John", "Mac", "Maze"]));

console.log("Program 5 : ")
const copyPersonObject = (arr1 ,key,value) =>( {...arr1,[key]:value})
console.log(copyPersonObject({firstName: "Alice", age: 20}, "lastName", "Johnson"))
console.log("Program 6 : ")
const copyEmployeeObject =(obj ,key,value)=>({...obj ,[key]:value})
 console.log(copyEmployeeObject({employeeId: 243, name: "Bob", age: 20}, "department", "IT department"))
console.log("Program 7 : ")
const mergeObjects =(obj1 ,obj2)=>({...obj1 ,  ...obj2})
console.log(mergeObjects({ x: "hello" }, { y: "world" }));
console.log("Program 8 : ")
const modifyObjectProperties=(a,b)=>({...a,...b})

console.log(modifyObjectProperties({ name: "Alice", age: 25 }, { age: 30 })); 
console.log("Program 9 : ")
const mergeObject =(a,b)=>({...a,...b})
console.log(mergeObject({ a: 1, b: 2 }, { b: 3, c: 4 })); 
console.log("Program 10 : ")
const mergeThreeArrays =(a,b,c)=> ([...a,...b,...c])
 console.log(mergeThreeArrays([11, 12], [15, 16, 17], [20, 21]));
console.log("Program 11 : ")
const mergeThreeArray =(a,b,c) =>[...a,...b,...c]
 console.log(mergeThreeArray([1, true], ["Are", "You", "Hungry"], [false, 2]));