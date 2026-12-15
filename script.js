const enrolledStudents = ["Partho", "sagar San", "Ram"];
console.log("Enrolled students:", enrolledStudents);

console.log("First student [0]:", enrolledStudents[0]);
console.log("Second student [1]:", enrolledStudents[1]);

console.log("Total students (length):", enrolledStudents.length);

enrolledStudents.push("Asmita");
console.log("After push('Asmita'):", enrolledStudents);

enrolledStudents.pop();
console.log("After pop():", enrolledStudents);

enrolledStudents.unshift("Sagar");
console.log("After unshift('Sagar'):", enrolledStudents);

enrolledStudents.shift();
console.log("After shift():", enrolledStudents);

for (let i = 0; i < enrolledStudents.length; i++) {
  console.log("Student " + (i + 1) + ":", enrolledStudents[i]);
}

let checkStep = 1;
while (checkStep <= 3) {
  console.log("Portfolio check:", checkStep);
  checkStep++;
}

enrolledStudents.push("Aiko");
console.log("Last student (length - 1):", enrolledStudents[enrolledStudents.length - 1]);

enrolledStudents[1] = "Hari San (Kyoto Eki)";
console.log("Updated index [1]:", enrolledStudents[1]);

const courses = ["Web Programming", "Web Programming 2", "Web Programming 3"];

function showCourse(courseName) {
  console.log("Course available:", courseName);
}

for (let i = 0; i < courses.length; i++) {
  showCourse(courses[i]);
}

const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

const formEl = document.getElementById("studentForm");
const messageEl = document.getElementById("message");
if (formEl && messageEl) {
  formEl.addEventListener("submit", function (event) {
    event.preventDefault();
    const nameInput = document.getElementById("student-name");
    messageEl.textContent = "Submitted information for " + nameInput.value + ".";
  });
}