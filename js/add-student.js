localStorage.removeItem("editStudentIndex");
const form = document.getElementById("registerForm");
const message = document.getElementById("message");

let students = JSON.parse(localStorage.getItem("students")) || [];

let editIndex = localStorage.getItem("editStudentIndex");

if (editIndex === null) {
    editIndex = null;
} else {
    editIndex = Number(editIndex);
}

// convert to number properly (IMPORTANT FIX)
if (editIndex !== null) {
    editIndex = Number(editIndex);
}

// ===============================
// EDIT MODE
// ===============================
if (editIndex !== null && students[editIndex]) {

    let student = students[editIndex];

    document.getElementById("name").value = student.name;
    document.getElementById("roll").value = student.roll;
    document.getElementById("email").value = student.email;
    document.getElementById("preference").value = student.preference;

    document.querySelector("h2").innerText = "Edit Student";
    document.getElementById("submitBtn").innerText = "Update Student";

    // hide password section completely
    const passwordSection = document.getElementById("passwordSection");
    passwordSection.style.display = "none";

    // IMPORTANT: remove validation completely
    document.getElementById("password").required = false;
    document.getElementById("confirmPassword").required = false;

    document.getElementById("password").disabled = true;
    document.getElementById("confirmPassword").disabled = true;
}

// ===============================
// FORM SUBMIT
// ===============================
form.addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let roll = document.getElementById("roll").value.trim();
    let email = document.getElementById("email").value.trim();
    let preference = document.getElementById("preference").value;
    let photoInput = document.getElementById("photo");

    // ==========================
    // ADD MODE
    // ==========================
    if (editIndex === null) {

        let password = document.getElementById("password").value;
        let confirmPassword = document.getElementById("confirmPassword").value;

        if (password !== confirmPassword) {
            message.style.color = "red";
            message.innerText = "Passwords do not match!";
            return;
        }

        let alreadyExists = students.some(s =>
         s.email.toLowerCase() === email.toLowerCase()
        );

        if (alreadyExists) {
            message.style.color = "red";
            message.innerText = "Student already exists!";
            return;
        }

        if (photoInput.files.length === 0) {
            message.style.color = "red";
            message.innerText = "Please select a photo!";
            return;
        }

        let reader = new FileReader();

        reader.onload = function () {

            students.push({
                name,
                roll,
                email,
                password,
                preference,
                photo: reader.result,
                room: "Not Assigned",
                pendingFees: 0,
                complaints: []
            });

            localStorage.setItem("students", JSON.stringify(students));

            message.style.color = "green";
            message.innerText = "Student added successfully!";
            form.reset();
            localStorage.removeItem("editStudentIndex");

            setTimeout(() => {
                window.location.href = "students.html";
            }, 1000);
        };

        reader.readAsDataURL(photoInput.files[0]);
    }

    // ==========================
    // EDIT MODE
    // ==========================
    else {

        if (!students[editIndex]) {
            message.style.color = "red";
            message.innerText = "Invalid student index!";
            return;
        }

        let oldPhoto = students[editIndex].photo;

        function saveStudent(photoData) {

            students[editIndex] = {
                ...students[editIndex],
                name,
                roll,
                email,
                preference,
                photo: photoData
            };

            localStorage.setItem("students", JSON.stringify(students));

            localStorage.removeItem("editStudentIndex");

            message.style.color = "green";
            message.innerText = "Student updated successfully!";

            setTimeout(() => {
                window.location.href = "students.html";
            }, 1000);
        }

        if (photoInput.files.length > 0) {

            let reader = new FileReader();

            reader.onload = function () {
                saveStudent(reader.result);
            };

            reader.readAsDataURL(photoInput.files[0]);

        } else {
            saveStudent(oldPhoto);
        }
    }
});