// ==========================================
// ADMIN COMPLAINT MANAGEMENT - admin-complaints.js
// ==========================================

// Check admin login
checkAdminLogin();

// Initialize page
initAdminPage("complaints");

// Store current complaint being edited
let currentComplaint = null;

// Get all complaints
function getAllComplaints() {
    return JSON.parse(localStorage.getItem("complaints")) || [];
}

// Get the student's current room so the admin view stays in sync with allotments.
function getStudentRoomNumber(complaint) {
    const students = JSON.parse(localStorage.getItem("students")) || [];
    const student = students.find(student => student.email === complaint.studentEmail);

    return student?.room || complaint.roomNumber || "N/A";
}

// Load and display complaints
function loadComplaints() {
    let complaints = getAllComplaints();
    let complaintsTableBody = document.getElementById("complaintsTableBody");

    if (complaints.length === 0) {
        complaintsTableBody.innerHTML = `
            <tr>
                <td colspan="8" style="text-align: center; padding: 30px;">
                    <p>No complaints available.</p>
                </td>
            </tr>
        `;
        return;
    }

    displayFilteredComplaints();
}

// Display filtered complaints
function displayFilteredComplaints() {
    let complaints = getAllComplaints();
    let searchValue = document.getElementById("searchInput").value.toLowerCase();
    let statusValue = document.getElementById("statusFilter").value;
    let categoryValue = document.getElementById("categoryFilter").value;

    // Filter complaints
    let filtered = complaints.filter(complaint => {
        let matchesSearch = 
            complaint.studentName.toLowerCase().includes(searchValue) ||
            complaint.studentEmail.toLowerCase().includes(searchValue) ||
            complaint.title.toLowerCase().includes(searchValue);

        let matchesStatus = !statusValue || complaint.status === statusValue;
        let matchesCategory = !categoryValue || complaint.category === categoryValue;

        return matchesSearch && matchesStatus && matchesCategory;
    });

    let complaintsTableBody = document.getElementById("complaintsTableBody");

    if (filtered.length === 0) {
        complaintsTableBody.innerHTML = `
            <tr>
                <td colspan="8" style="text-align: center; padding: 30px;">
                    <p>No complaints match your search criteria.</p>
                </td>
            </tr>
        `;
        return;
    }

    // Sort by date (newest first)
    filtered.sort((a, b) => new Date(b.date) - new Date(a.date));

    complaintsTableBody.innerHTML = "";

    filtered.forEach(complaint => {
        let statusBadge = `<span class="badge ${getStatusClass(complaint.status)}">${complaint.status}</span>`;
        
        let row = `
            <tr>
                <td><small>${complaint.id}</small></td>
                <td>${complaint.studentName}</td>
                <td>${getStudentRoomNumber(complaint)}</td>
                <td>${complaint.category}</td>
                <td>${complaint.title}</td>
                <td>${complaint.date}</td>
                <td>${statusBadge}</td>
                <td>
                    <button class="btn-small" onclick="openModal('${complaint.id}')">View</button>
                </td>
            </tr>
        `;

        complaintsTableBody.innerHTML += row;
    });
}

// Get status class for badge
function getStatusClass(status) {
    switch(status) {
        case "Pending":
            return "badge-pending";
        case "In Progress":
            return "badge-in-progress";
        case "Resolved":
            return "badge-resolved";
        case "Rejected":
            return "badge-rejected";
        default:
            return "badge-pending";
    }
}

// Open complaint details modal
function openModal(complaintId) {
    let complaints = getAllComplaints();
    currentComplaint = complaints.find(c => c.id === complaintId);

    if (!currentComplaint) {
        showNotification("Complaint not found", "error");
        return;
    }

    // Populate modal with complaint details
    document.getElementById("modalComplaintId").textContent = currentComplaint.id;
    document.getElementById("modalStudentName").textContent = currentComplaint.studentName;
    document.getElementById("modalStudentEmail").textContent = currentComplaint.studentEmail;
    document.getElementById("modalRoomNumber").textContent = getStudentRoomNumber(currentComplaint);
    document.getElementById("modalCategory").textContent = currentComplaint.category;
    document.getElementById("modalTitle").textContent = currentComplaint.title;
    document.getElementById("modalDescription").textContent = currentComplaint.description;
    document.getElementById("modalDate").textContent = currentComplaint.date;
    document.getElementById("modalStatusSelect").value = currentComplaint.status;
    document.getElementById("modalNotes").value = currentComplaint.notes || "";

    // Show modal
    document.getElementById("complaintModal").style.display = "block";
}

// Close modal
function closeModal() {
    document.getElementById("complaintModal").style.display = "none";
    currentComplaint = null;
}

// Save complaint status
function saveComplaintStatus() {
    if (!currentComplaint) return;

    let newStatus = document.getElementById("modalStatusSelect").value;
    let notes = document.getElementById("modalNotes").value.trim();

    // Update complaint
    let complaints = getAllComplaints();
    let index = complaints.findIndex(c => c.id === currentComplaint.id);

    if (index !== -1) {
        complaints[index].status = newStatus;
        complaints[index].notes = notes;
        localStorage.setItem("complaints", JSON.stringify(complaints));
    }

    showNotification("Complaint status updated successfully!", "success");
    closeModal();
    loadComplaints();
}

// Event listeners for filters
document.getElementById("searchInput").addEventListener("input", displayFilteredComplaints);
document.getElementById("statusFilter").addEventListener("change", displayFilteredComplaints);
document.getElementById("categoryFilter").addEventListener("change", displayFilteredComplaints);

// Close modal when clicking outside
window.addEventListener("click", function(event) {
    let modal = document.getElementById("complaintModal");
    if (event.target === modal) {
        closeModal();
    }
});

// Load complaints on page load
loadComplaints();

// Reload when page becomes visible
document.addEventListener("visibilitychange", function() {
    if (!document.hidden) {
        loadComplaints();
    }
});
