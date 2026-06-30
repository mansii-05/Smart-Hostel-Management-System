// Check if user is logged in
if(localStorage.getItem("loggedIn") !== "true"){
    window.location.href = "login.html";
}

// Get current student
let student = JSON.parse(
    localStorage.getItem("currentStudent")
);

console.log(student);

// Welcome message
document.getElementById("welcome").innerHTML =
    `Welcome, <span>${student.name}</span> 👋`;

// Profile picture
document.getElementById("profilePic").src =
    student.photo;

// Student information
document.getElementById("studentName").innerHTML =
    "<span class='label'>Name:</span> " +
    student.name;

document.getElementById("studentRoll").innerHTML =
    "<span class='label'>Roll No:</span> " +
    student.roll;

document.getElementById("studentEmail").innerHTML =
    "<span class='label'>Email:</span> " +
    student.email;

// Notices
let notices =
    JSON.parse(
        localStorage.getItem("notices")
    ) || [];

console.log(notices);

let noticeDiv =
    document.getElementById(
        "studentNotices"
    );

console.log(noticeDiv);

if(noticeDiv){

    notices.forEach(function(notice){

        noticeDiv.innerHTML +=
            `<p>📢 ${notice}</p>`;

    });

}   