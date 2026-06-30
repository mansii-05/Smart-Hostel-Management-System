// ================= LOGIN CHECK =================

if (localStorage.getItem("loggedIn") !== "true") {
    window.location.href = "login.html";
}


// ================= CURRENT STUDENT =================

let currentStudent = JSON.parse(
    localStorage.getItem("currentStudent")
);


// Get latest student data

let students = JSON.parse(
    localStorage.getItem("students")
) || [];

let student = students.find(
    s => s.email === currentStudent.email
);


// Update currentStudent

localStorage.setItem(
    "currentStudent",
    JSON.stringify(student)
);


// ================= TOPBAR =================

document.getElementById("welcome").innerHTML =
    `Welcome, <span>${student.name}</span> 👋`;

document.getElementById("profilePic").src =
    student.photo;