// ==========================================
// SHARED UTILITY FUNCTIONS FOR HOSTELHUB
// ==========================================

// ========== LOGIN CHECK ==========
function checkLogin() {
    if (localStorage.getItem("loggedIn") !== "true") {
        window.location.href = "login.html";
        return false;
    }
    return true;
}

// ========== GET CURRENT STUDENT ==========
function getCurrentStudent() {
    let currentStudent = JSON.parse(
        localStorage.getItem("currentStudent")
    );

    if (!currentStudent) {
        window.location.href = "login.html";
        return null;
    }

    // Get latest student data from students array
    let students = JSON.parse(
        localStorage.getItem("students")
    ) || [];

    let student = students.find(
        s => s.email === currentStudent.email
    );

    if (!student) {
        localStorage.removeItem("loggedIn");
        localStorage.removeItem("currentStudent");
        window.location.href = "login.html";
        return null;
    }

    // Update currentStudent with latest data
    localStorage.setItem(
        "currentStudent",
        JSON.stringify(student)
    );

    return student;
}

// ========== SET TOPBAR ==========
function setTopbar(title = "Welcome", subtitle = "") {
    let student = getCurrentStudent();
    if (!student) return;

    let welcomeEl = document.getElementById("welcome");
    let profilePicEl = document.getElementById("profilePic");

    if (welcomeEl) {
        welcomeEl.innerHTML = `Welcome, <span>${student.name}</span> 👋`;
    }

    if (profilePicEl) {
        profilePicEl.src = student.photo || "images/default-avatar.png";
        profilePicEl.onerror = function() {
            this.src = "images/default-avatar.png";
        };
    }
}

// ========== LOGOUT ==========
function logout() {
    localStorage.removeItem("loggedIn");
    localStorage.removeItem("currentStudent");
    window.location.href = "login.html";
}

// ========== GET CURRENT ADMIN ==========
function checkAdminLogin() {
    if (localStorage.getItem("adminLoggedIn") !== "true") {
        window.location.href = "admin-login.html";
        return false;
    }
    return true;
}

// ========== SHOW NOTIFICATION ==========
function showNotification(message, type = "success") {
    // Create notification element
    let notification = document.createElement("div");
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add to body
    document.body.appendChild(notification);
    
    // Trigger animation
    setTimeout(() => {
        notification.classList.add("show");
    }, 10);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.classList.remove("show");
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// ========== SET ACTIVE NAV LINK ==========
function setActiveNav(pageName) {
    // Remove active from all nav items
    document.querySelectorAll(".sidebar li").forEach(li => {
        li.classList.remove("active");
    });

    // Add active to current page nav item
    let navItems = {
        "dashboard": 0,
        "profile": 1,
        "notices": 2,
        "complaints": 3,
        "fees": 4
    };

    if (navItems[pageName] !== undefined) {
        let navItem = document.querySelectorAll(".sidebar li")[navItems[pageName]];
        if (navItem) {
            navItem.classList.add("active");
        }
    }
}

// ========== INITIALIZE PAGE ==========
function initPage(pageName) {
    checkLogin();
    setTopbar();
    setActiveNav(pageName);
}

// ========== INITIALIZE ADMIN PAGE ==========
function initAdminPage(pageName) {
    checkAdminLogin();
    let adminName = localStorage.getItem("adminName") || "Admin";
    
    let welcomeEl = document.getElementById("welcome");
    if (welcomeEl) {
        welcomeEl.innerHTML = `Welcome, <span>${adminName}</span> 👋`;
    }
}

// ========== GET ALL COMPLAINTS ==========
function getAllComplaints() {
    return JSON.parse(
        localStorage.getItem("complaints")
    ) || [];
}

// ========== SAVE COMPLAINTS ==========
function saveComplaints(complaints) {
    localStorage.setItem(
        "complaints",
        JSON.stringify(complaints)
    );
}

// ========== ADD COMPLAINT ==========
function addComplaint(complaintData) {
    let complaints = getAllComplaints();
    
    let complaint = {
        id: "complaint_" + Date.now(),
        studentEmail: complaintData.studentEmail,
        studentName: complaintData.studentName,
        roomNumber: complaintData.roomNumber,
        category: complaintData.category,
        title: complaintData.title,
        description: complaintData.description,
        date: new Date().toLocaleDateString(),
        status: "Pending"
    };

    complaints.push(complaint);
    saveComplaints(complaints);
    
    return complaint;
}

// ========== GET STUDENT COMPLAINTS ==========
function getStudentComplaints(studentEmail) {
    let complaints = getAllComplaints();
    return complaints.filter(c => c.studentEmail === studentEmail);
}

// ========== UPDATE COMPLAINT STATUS ==========
function updateComplaintStatus(complaintId, newStatus) {
    let complaints = getAllComplaints();
    let complaint = complaints.find(c => c.id === complaintId);
    
    if (complaint) {
        complaint.status = newStatus;
        saveComplaints(complaints);
        return true;
    }
    return false;
}

// ========== GENERATE COMPLAINT ID ==========
function generateId(prefix = "id") {
    return prefix + "_" + Math.random().toString(36).substr(2, 9);
}
