
const studentsData = [
  { name: 'Rahul', rollNo: 101, hindi: 80, english: 75, maths: 90 },
  { name: 'Amit', rollNo: 102, hindi: 85, english: 70, maths: 95 },
  { name: 'Priya', rollNo: 103, hindi: 78, english: 92, maths: 87 }
];


const marksComputer = [88, 92, 95];


for (let i = 0; i < studentsData.length; i++) {
  studentsData[i].computer = marksComputer[i];
}


console.log("1.1 Students Data with Computer Marks:");
for (let i = 0; i < studentsData.length; i++) {
  console.log("Name : "+studentsData[i].name + " Roll No : " + studentsData[i].rollNo + " Hindi : " + studentsData[i].hindi + " English : " + studentsData[i].english + " Maths : " + studentsData[i].maths+" Computer : " +studentsData[i].computer);
}


const marksScience = [82, 90, 88];
for (let i = 0; i < studentsData.length; i++) {
  studentsData[i].science = marksScience[i];
}


console.log("\n1.2 Students Data with Science Marks:");
for (let i = 0; i < studentsData.length; i++) {
   console.log("Name : "+studentsData[i].name + " Roll No : " + studentsData[i].rollNo + " Hindi : " + studentsData[i].hindi + " English : " + studentsData[i].english + " Maths : " + studentsData[i].maths+" Computer : " +studentsData[i].computer + " Science : " +studentsData[i].science);
}

const kaveriData = {
  name: 'Kaveri',
  rollNo: 104,
  hindi: 84,
  english: 88,
  maths: 78,
  computer: 90,
  science: 86
};

console.log("\n2.1 Kaveri's Data:");
console.log(kaveriData);
studentsData.push(kaveriData);
console.log("\n2.2 Updated Students with kaveri:");
for (let i = 0; i < studentsData.length; i++) {
  console.log("Name : "+studentsData[i].name + " Roll No : " + studentsData[i].rollNo + " Hindi : " + studentsData[i].hindi + " English : " + studentsData[i].english + " Maths : " + studentsData[i].maths+" Computer : " +studentsData[i].computer + " Science : " +studentsData[i].science);
}


for (let i = 0; i < studentsData.length; i++) {
  const student = studentsData[i];
  student.totalMarks = student.hindi + student.english + student.maths + student.computer + student.science;
}

console.log("\n2.3 Students Data with Total Marks:");
for (let i = 0; i < studentsData.length; i++) {
  console.log("Name : "+studentsData[i].name + " Roll No : " + studentsData[i].rollNo + " Total Marks : " + studentsData[i].totalMarks );
}
for (let i = 0; i < studentsData.length; i++) {
  const student = studentsData[i];
  student.avgMarks = (student.totalMarks / 5); 
}

console.log("\n2.4 Students Data with Average Marks:");
for (let i = 0; i < studentsData.length; i++) {
  console.log("Name : "+studentsData[i].name + " Roll No : " + studentsData[i].rollNo + " Average Marks : " + studentsData[i].avgMarks );
}

function calculateGrade(avg) {
  avg = Number(avg); 
  if (avg >= 90) return 'A';
  else if (avg >= 80) return 'B';
  else if (avg >= 70) return 'C';
  else if (avg >= 60) return 'D';
  else if (avg >= 50) return 'E';
  else return 'F';
}


for (let i = 0; i < studentsData.length; i++) {
  const student = studentsData[i];
  const grade = calculateGrade(student.avgMarks);

  console.log(`\n ====Report Card for ${student.name}: ====`);
  console.log(`Roll No: ${student.rollNo}\n------\n marks \n-------`);
  console.log(`Hindi: ${student.hindi}`);
  console.log(`English: ${student.english}`);
  console.log(`Maths: ${student.maths}`);
  console.log(`Computer: ${student.computer}`);
  console.log(`Science: ${student.science}\n------`);
  console.log(`Total Marks: ${student.totalMarks}`);
  console.log(`Average Marks: ${student.avgMarks}`);
  console.log(`Grade: ${grade}\n------  ------ ------ ------`);
}
