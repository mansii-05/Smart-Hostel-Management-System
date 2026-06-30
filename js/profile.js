// ==========================================
// PROFILE PAGE - profile.js
// ==========================================

// Initialize page
initPage("profile");

// Get current student
let student = getCurrentStudent();

// Display profile information
function displayProfile() {
    if (!student) return;

    document.getElementById("profileName").textContent = student.name || "-";
    document.getElementById("profileEmail").textContent = student.email || "-";
    document.getElementById("profilePhone").textContent = student.phone || "-";
    document.getElementById("profileRoom").textContent = student.room || "-";
    document.getElementById("profileBlock").textContent = student.block || "-";
    document.getElementById("profileEnrollment").textContent = student.enrollmentDate || "-";
    document.getElementById("profilePhotoLarge").src = student.photo || "images/default-avatar.png";
    document.getElementById("profilePhotoLarge").onerror = function() {
        this.src = "images/default-avatar.png";
    };
}

// Edit profile
function editProfile() {
    document.getElementById("editProfileForm").style.display = "block";
    
    // Populate form with current data
    document.getElementById("editName").value = student.name || "";
    document.getElementById("editPhone").value = student.phone || "";
    document.getElementById("editPhoto").value = student.photo || "";
    
    // Scroll to form
    document.getElementById("editProfileForm").scrollIntoView({ behavior: "smooth" });
}

// Save profile changes
function saveProfile() {
    let newName = document.getElementById("editName").value.trim();
    let newPhone = document.getElementById("editPhone").value.trim();
    let newPhoto = document.getElementById("editPhoto").value.trim();

    if (!newName) {
        showNotification("Please enter a name", "error");
        return;
    }

    // Update student object
    student.name = newName;
    student.phone = newPhone;
    student.photo = newPhoto;

    // Update in students array
    let students = JSON.parse(localStorage.getItem("students")) || [];
    let index = students.findIndex(s => s.email === student.email);
    
    if (index !== -1) {
        students[index] = student;
        localStorage.setItem("students", JSON.stringify(students));
    }

    // Update currentStudent
    localStorage.setItem("currentStudent", JSON.stringify(student));

    // Refresh display
    displayProfile();
    setTopbar();
    
    // Hide form and show notification
    document.getElementById("editProfileForm").style.display = "none";
    showNotification("Profile updated successfully!", "success");
}

// Cancel edit
function cancelEdit() {
    document.getElementById("editProfileForm").style.display = "none";
}

// Display profile on page load
displayProfile();
