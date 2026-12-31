import { makeGreeting, makeStudent, calculateAverage } from "./utils.js";

const form = document.getElementById("studentForm");
const nameInput = document.getElementById("studentName");
const courseInput = document.getElementById("studentCourse");
const studentList = document.getElementById("studentList");
const studentCount = document.getElementById("studentCount");
const message = document.getElementById("message");

let students = [
  makeStudent("nihal", "HTML & CSS"),
  makeStudent("balaji", "JavaScript")
];

// Arrow function + destructuring + template literal.
const renderStudent = ({ id, name, course }) => {
  const li = document.createElement("li");
  const info = document.createElement("div");
  info.className = "student-info";

  const studentName = document.createElement("strong");
  studentName.textContent = name;

  const studentCourse = document.createElement("small");
  studentCourse.textContent = `Course: ${course}`;

  info.append(studentName, studentCourse);

  const removeButton = document.createElement("button");
  removeButton.className = "remove-btn";
  removeButton.textContent = "Remove";
  removeButton.addEventListener("click", () => {
    // filter() returns a new array without the selected student.
    students = students.filter(student => student.id !== id);
    renderStudents();
  });

  li.append(info, removeButton);
  return li;
};

const renderStudents = () => {
  studentList.innerHTML = "";
  students.forEach(student => studentList.appendChild(renderStudent(student)));
  studentCount.textContent = `${students.length} student${students.length === 1 ? "" : "s"}`;
};

form.addEventListener("submit", event => {
  event.preventDefault();

  const name = nameInput.value.trim();
  const course = courseInput.value.trim();

  if (!name || !course) {
    message.textContent = "Please enter both a name and a course.";
    return;
  }

  // Spread operator creates a new array with the new student included.
  const newStudent = makeStudent(name, course);
  students = [...students, newStudent];

  message.textContent = makeGreeting(name);
  form.reset();
  renderStudents();
  nameInput.focus();
});

// Default parameter and rest parameter demonstration in the console.
console.log(makeGreeting());
console.log("Average score:", calculateAverage(80, 90, 100));

// Destructuring example.
const firstStudent = students[0];
const { name: firstName, course: firstCourse } = firstStudent;
console.log(`First student: ${firstName} studies ${firstCourse}`);

renderStudents();
