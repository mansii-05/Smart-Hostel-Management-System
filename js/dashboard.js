// ==========================================
// DASHBOARD PAGE - dashboard.js
// ==========================================

// Initialize page
initPage("dashboard");

// Get current student
let student = getCurrentStudent();

// Display dashboard cards
function displayDashboard() {
    if (!student) return;

    // Room Card
    document.getElementById("roomCard").textContent =
        student.room || "Not Assigned";

    // Fees Card
    let allFees = JSON.parse(localStorage.getItem("fees")) || [];
    let studentFees = allFees.filter(f => f.studentEmail === student.email && f.status === "Pending");
    let totalPending = studentFees.reduce((sum, f) => sum + parseFloat(f.amount || 0), 0);
    document.getElementById("feesCard").textContent =
        "₹" + totalPending.toLocaleString();

    // Complaints Card
    let allComplaints = JSON.parse(localStorage.getItem("complaints")) || [];
    let studentComplaints = allComplaints.filter(c => c.studentEmail === student.email);
    document.getElementById("complaintCard").textContent =
        studentComplaints.length;

    // Notices Card
    let notices = JSON.parse(localStorage.getItem("notices")) || [];
    document.getElementById("noticeCard").textContent =
        notices.length;

    // Latest Notice
    let latestNoticeEl = document.getElementById("latestNotice");
    if (notices.length > 0) {
        let latestNotice = notices[notices.length - 1];
        let noticeContent = typeof latestNotice === "string" ? latestNotice : latestNotice.content || latestNotice.text || "";
        let noticeTitle = typeof latestNotice === "string" ? "Latest Notice" : latestNotice.title || "Latest Notice";
        
        latestNoticeEl.innerHTML = `
            <div class="notice-box">
                <h4>${noticeTitle}</h4>
                <p>${noticeContent}</p>
            </div>
        `;
    } else {
        latestNoticeEl.innerHTML = `
            <p style="color: #999; text-align: center; padding: 30px;">
                No notices available.
            </p>
        `;
    }
}

// Reload dashboard when page becomes visible
document.addEventListener("visibilitychange", function() {
    if (!document.hidden) {
        displayDashboard();
    }
});

// Display dashboard on page load
displayDashboard();