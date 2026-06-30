// =============================
// LOGIN CHECK
// =============================

if (localStorage.getItem("loggedIn") !== "true") {
    window.location.href = "login.html";
}


// =============================
// GET LATEST STUDENT DATA
// =============================

let currentStudent = JSON.parse(
    localStorage.getItem("currentStudent")
);

let students =
    JSON.parse(localStorage.getItem("students"))
    || [];

let student =
    students.find(s => s.email === currentStudent.email);

if (!student) {
    alert("Student not found!");
    window.location.href = "login.html";
}

// Refresh latest data
localStorage.setItem(
    "currentStudent",
    JSON.stringify(student)
);


// =============================
// TOP BAR
// =============================

document.getElementById("welcome").innerHTML =
    `Welcome, <span>${student.name}</span> 👋`;

document.getElementById("profilePic").src =
    student.photo;


// =============================
// DASHBOARD CARDS
// =============================

document.getElementById("roomCard").innerText =
    student.room || "Not Assigned";

document.getElementById("feesCard").innerText =
    "₹" + (student.pendingFees || 0);

document.getElementById("complaintCard").innerText =
    student.complaints
        ? student.complaints.length
        : 0;


// =============================
// NOTICES
// =============================

let notices =
    JSON.parse(localStorage.getItem("notices"))
    || [];

document.getElementById("noticeCard").innerText =
    notices.length;

document.getElementById("latestNotice").innerText =
    notices.length
        ? notices[notices.length - 1]
        : "No notices available.";


// Notice Page

let noticeContainer =
    document.getElementById("allNotices");

if(noticeContainer){

    if(notices.length===0){

        noticeContainer.innerHTML =
            "<p>No notices available.</p>";

    }

    else{

        notices.forEach(function(notice){

            noticeContainer.innerHTML += `
                <div class="notice-box">
                    📢 ${notice}
                </div>
            `;

        });

    }

}


// =============================
// PROFILE
// =============================

document.getElementById("profilePhotoLarge").src =
    student.photo;

document.getElementById("profileName").innerText =
    student.name;

document.getElementById("profileRoll").innerText =
    student.roll;

document.getElementById("profileEmail").innerText =
    student.email;

document.getElementById("profileRoom").innerText =
    student.room || "Not Assigned";

document.getElementById("profilePreference").innerText =
    student.preference || "Not Selected";

document.getElementById("profileFees").innerText =
    student.pendingFees || 0;


// =============================
// SECTION NAVIGATION
// =============================

function showSection(sectionId){

    let pages =
        document.querySelectorAll(".page");

    pages.forEach(function(page){

        page.style.display = "none";

    });

    document.getElementById(sectionId).style.display =
        "block";

}