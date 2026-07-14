// ==========================================
// PROFILE PAGE - profile.js
// ==========================================

initPage("profile");

let student = getCurrentStudent();
let selectedPhotoBase64 = "";

function displayProfile() {
    if (!student) return;

    document.getElementById("profileName").textContent = student.name || "-";
    document.getElementById("profileEmail").textContent = student.email || "-";
    document.getElementById("profilePhone").textContent = student.phone || "-";
    document.getElementById("profileRoom").textContent = student.room || "-";
    document.getElementById("profileBlock").textContent = student.block || "-";
    document.getElementById("profileEnrollment").textContent = student.enrollmentDate || "-";

    const profileImage = document.getElementById("profilePhotoLarge");
    profileImage.src = student.photo || "images/default-avatar.png";
    profileImage.onerror = function() {
        this.src = "images/default-avatar.png";
    };
}

function handlePhotoSelection(event) {
    const file = event.target.files[0];
    const preview = document.getElementById("photoPreview");

    if (!file) {
        selectedPhotoBase64 = "";
        preview.src = student.photo || "images/default-avatar.png";
        preview.style.display = student.photo ? "block" : "none";
        return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
        selectedPhotoBase64 = e.target.result;
        preview.src = selectedPhotoBase64;
        preview.style.display = "block";
    };
    reader.readAsDataURL(file);
}

function editProfile() {
    document.getElementById("editProfileForm").style.display = "block";
    document.getElementById("editName").value = student.name || "";
    document.getElementById("editPhone").value = student.phone || "";
    document.getElementById("editPhoto").value = "";
    selectedPhotoBase64 = "";

    const preview = document.getElementById("photoPreview");
    preview.src = student.photo || "images/default-avatar.png";
    preview.style.display = student.photo ? "block" : "none";

    document.getElementById("editProfileForm").scrollIntoView({ behavior: "smooth" });
}

function saveProfile() {
    const newName = document.getElementById("editName").value.trim();
    const newPhone = document.getElementById("editPhone").value.trim();

    if (!newName) {
        showNotification("Please enter a name", "error");
        return;
    }

    student.name = newName;
    student.phone = newPhone;
    student.photo = selectedPhotoBase64 || student.photo || "";

    const students = JSON.parse(localStorage.getItem("students")) || [];
    const index = students.findIndex(item => item.email === student.email);

    if (index !== -1) {
        students[index] = student;
        localStorage.setItem("students", JSON.stringify(students));
    }

    localStorage.setItem("currentStudent", JSON.stringify(student));
    displayProfile();
    setTopbar();

    document.getElementById("editProfileForm").style.display = "none";
    showNotification("Profile updated successfully!", "success");
}

function cancelEdit() {
    document.getElementById("editProfileForm").style.display = "none";
}

document.getElementById("editPhoto").addEventListener("change", handlePhotoSelection);
displayProfile();
