console.log("Hello Aabid!");
console.log("Welcome to JavaScript.");
console.log("Day 03 Internship Training");
let name = "Aabid";
let age = 22;

const country = "India";

console.log(name);
console.log(age);
console.log(country);
let city = "Vijayawada";

city = "Hyderabad";

console.log(city);
// Strings
let studentName = "Aabid";
let college = "Amrita sai institute of science and technology";

// Numbers
let marks = 85;
let totalMarks = 100;

// Display output
console.log("Student Name: " + studentName);
console.log("College: " + college);
console.log("Marks: " + marks);
console.log("Total Marks: " + totalMarks);

// Arithmetic operations
console.log("Addition:", 10 + 5);
console.log("Subtraction:", 10 - 5);
console.log("Multiplication:", 10 * 5);
console.log("Division:", 10 / 5);
let student = "Aabid";
let score = 85;

console.log(`My name is ${student}`);
console.log(`I scored ${score} marks`);
let message = "Welcome to JavaScript";

console.log(message.length);
console.log(message.toUpperCase());
console.log(message.toLowerCase());
console.log(message.includes("JavaScript"));
let voterAge = 20;

if (voterAge >= 18) {
    console.log("You are eligible to vote.");
}
else {
    console.log("You are not eligible to vote.");
}
let studentMarks = 85;

if (studentMarks >= 90) {
    console.log("Grade A");
}
else if (studentMarks >= 75) {
    console.log("Grade B");
}
else if (studentMarks >= 50) {
    console.log("Grade C");
}
else {
    console.log("Fail");
}
let ageCheck = 22;
let hasID = true;

// AND operator
console.log(ageCheck >= 18 && hasID == true);

// OR operator
console.log(ageCheck >= 18 || hasID == false);

// NOT operator
console.log(!hasID);
let count = 1;

while (count <= 5) {
    console.log(count);
    count++;
}
function greet() {
    console.log("Hello Aabid!");
    console.log("Welcome to Day 03 Internship.");
}

greet();
function greetStudent(name) {
    console.log("Welcome " + name);
}

greetStudent("Aabid");
greetStudent("Rahul");
// Addition
function addition(a, b) {
    return a + b;
}

// Subtraction
function subtraction(a, b) {
    return a - b;
}

// Multiplication
function multiplication(a, b) {
    return a * b;
}

// Division
function division(a, b) {
    return a / b;
}

// Function calls
console.log("Addition:", addition(20, 10));
console.log("Subtraction:", subtraction(20, 10));
console.log("Multiplication:", multiplication(20, 10));
console.log("Division:", division(20, 10));
function checkEvenOdd(number) {
    if (number % 2 === 0) {
        console.log(number + " is Even");
    } else {
        console.log(number + " is Odd");
    }
}

checkEvenOdd(10);
checkEvenOdd(7);
checkEvenOdd(24);
checkEvenOdd(15);