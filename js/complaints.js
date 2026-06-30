// ==========================================
// COMPLAINTS PAGE - complaints.js
// ==========================================

// Initialize page
initPage("complaints");

// Get current student
let student = getCurrentStudent();

// ========== SUBMIT COMPLAINT ==========
document.getElementById("submitComplaintBtn").addEventListener("click", submitComplaint);

function submitComplaint() {
    let category = document.getElementById("complaintCategory").value.trim();
    let title = document.getElementById("complaintTitle").value.trim();
    let description = document.getElementById("complaintDescription").value.trim();

    // Validation
    if (!category) {
        showNotification("Please select a category", "error");
        return;
    }

    if (!title) {
        showNotification("Please enter a complaint title", "error");
        return;
    }

    if (!description) {
        showNotification("Please enter a description", "error");
        return;
    }

    // Create complaint object
    let complaint = {
        id: "complaint_" + Date.now(),
        studentEmail: student.email,
        studentName: student.name,
        roomNumber: student.room || "N/A",
        category: category,
        title: title,
        description: description,
        date: new Date().toLocaleDateString(),
        status: "Pending"
    };

    // Add to complaints array
    let complaints = JSON.parse(localStorage.getItem("complaints")) || [];
    complaints.push(complaint);
    localStorage.setItem("complaints", JSON.stringify(complaints));

    // Clear form
    document.getElementById("complaintCategory").value = "";
    document.getElementById("complaintTitle").value = "";
    document.getElementById("complaintDescription").value = "";

    // Show notification and reload
    showNotification("Complaint submitted successfully!", "success");
    displayComplaints();
}

// ========== DISPLAY COMPLAINTS ==========
function displayComplaints() {
    let complaints = JSON.parse(localStorage.getItem("complaints")) || [];
    let studentComplaints = complaints.filter(c => c.studentEmail === student.email);
    
    let complaintList = document.getElementById("complaintList");

    if (studentComplaints.length === 0) {
        complaintList.innerHTML = `
            <div class="empty-state">
                No complaints submitted yet.
            </div>
        `;
        return;
    }

    complaintList.innerHTML = "";

    studentComplaints.forEach(complaint => {
        let statusColor = getStatusColor(complaint.status);
        
        let complaintHTML = `
            <div class="complaint-box animate-slideIn">
                <div class="complaint-header">
                    <div>
                        <h4>${complaint.title}</h4>
                        <small class="complaint-category">📁 ${complaint.category}</small>
                    </div>
                    <span class="badge ${statusColor}">${complaint.status}</span>
                </div>
                <p class="complaint-description">${complaint.description}</p>
                <div class="complaint-footer">
                    <small>📅 ${complaint.date}</small>
                </div>
            </div>
        `;

        complaintList.innerHTML += complaintHTML;
    });
}

// ========== GET STATUS COLOR CLASS ==========
function getStatusColor(status) {
    switch(status.toLowerCase()) {
        case "pending":
            return "badge-pending";
        case "in progress":
            return "badge-in-progress";
        case "resolved":
            return "badge-resolved";
        case "rejected":
            return "badge-rejected";
        default:
            return "badge-pending";
    }
}

// ========== RELOAD COMPLAINTS ON PAGE VISIBILITY ==========
document.addEventListener("visibilitychange", function() {
    if (!document.hidden) {
        displayComplaints();
    }
});

// Display complaints on page load
displayComplaints();