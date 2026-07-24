// ===============================
// Task 1 - Welcome Message
// ===============================
console.log("Welcome to Student Record System");


// ===============================
// Task 2 - Declare and Update Variables
// ===============================
let systemName = "Student Record System";
let totalStudents = 4;

console.log("System Name:", systemName);
console.log("Total Students:", totalStudents);


// ===============================
// Task 3 - Identify Datatypes
// ===============================
let studentName = "John";
let studentMarks = 85;
let isPassed = true;

console.log(typeof studentName);
console.log(typeof studentMarks);
console.log(typeof isPassed);


// ===============================
// Task 4 - Perform a Calculation
// ===============================
let s1 = 80;
let s2 = 90;
let s3 = 70;

let average = (s1 + s2 + s3) / 3;

console.log("Average Marks:", average);


// ===============================
// Task 5 - Classify a Record
// ===============================
let marks = 75;

if (marks >= 40) {
    console.log("Student Passed");
} else {
    console.log("Student Failed");
}


// ===============================
// Task 6 - Iterate Over Records
// ===============================
let students = [
    { id: 1, name: "John", marks: 85 },
    { id: 2, name: "Alice", marks: 92 },
    { id: 3, name: "Bob", marks: 67 },
    { id: 4, name: "David", marks: 45 }
];

for (let student of students) {
    console.log(student.id, student.name, student.marks);
}


// ===============================
// Task 7 - Skip or Stop Early
// ===============================
console.log("Students with marks >= 50:");

for (let student of students) {
    if (student.marks < 50) {
        continue;
    }
    console.log(student.name, student.marks);
}


// ===============================
// Task 8 - Add & Find
// ===============================
students.push({
    id: 5,
    name: "Emma",
    marks: 95
});

let highest = students[0];

for (let student of students) {
    if (student.marks > highest.marks) {
        highest = student;
    }
}

console.log("Highest Marks:", highest.name, highest.marks);


// ===============================
// Task 9 - Remove & Sort
// ===============================
students.pop();

students.sort((a, b) => a.marks - b.marks);

console.log("Sorted Students:");
console.log(students);


// ===============================
// Task 10 - Create and Print an Object
// ===============================
let student = {
    id: 101,
    name: "Kevin",
    age: 20,
    course: "B.Tech",
    marks: 88
};

console.log(student.id);
console.log(student.name);
console.log(student.age);
console.log(student.course);
console.log(student.marks);


// ===============================
// Task 11 - Function
// ===============================
function checkResult(name, marks) {
    if (marks >= 40) {
        return name + " : Pass";
    } else {
        return name + " : Fail";
    }
}

console.log(checkResult("John", 76));


// ===============================
// Task 12 - Arrow Function
// ===============================
const result = (name, marks) => {
    return marks >= 40 ? name + " : Pass" : name + " : Fail";
};

console.log(result("Alice", 35));


// ===============================
// Task 13 - Template Literals
// ===============================
console.log(
`Student Details
Name : ${student.name}
Age : ${student.age}
Course : ${student.course}
Marks : ${student.marks}`
);


// ===============================
// Task 14 - Date Object
// ===============================
let admissionDate = new Date("2025-07-21");

console.log("Admission Date:", admissionDate.toDateString());


// ===============================
// Task 15 - Math Method
// ===============================
let marksArray = students.map(student => student.marks);

console.log("Highest Marks:", Math.max(...marksArray));
console.log("Rounded Average:", Math.round(average));
console.log("Random Number:", Math.random());
