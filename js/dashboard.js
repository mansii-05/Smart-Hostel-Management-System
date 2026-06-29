// Check if user is logged in
if(localStorage.getItem("loggedIn") !== "true"){
    window.location.href = "login.html";
}

// Get current student data
let student = JSON.parse(
    localStorage.getItem("currentStudent")
);

// Welcome message
document.getElementById("welcome").innerHTML =
    `Welcome, <span>${student.name}</span> 👋`;

// Top-right profile photo
document.getElementById("profilePic").src =
    student.photo;

// Student information
document.getElementById("studentName").innerHTML =
    "<span class='label'>Name:</span> " + student.name;

document.getElementById("studentRoll").innerHTML =
    "<span class='label'>Roll No:</span> " + student.roll;

document.getElementById("studentEmail").innerHTML =
    "<span class='label'>Email:</span> " + student.email;