// ==========================================
// DASHBOARD PAGE - dashboard.js
// ==========================================

initPage("dashboard");

let student = getCurrentStudent();

function displayDashboard() {
    if (!student) return;

    document.getElementById("roomCard").textContent = student.room || "Not Assigned";

    const feeSettings = JSON.parse(localStorage.getItem("feeSettings")) || {};
    const hostelFee = Number(feeSettings.hostelFee || 0);
    const messFee = Number(feeSettings.messFee || 0);
    const totalFee = hostelFee + messFee;

    if (totalFee > 0) {
        document.getElementById("feesCard").textContent = `₹${totalFee.toLocaleString()} total`;
    } else {
        document.getElementById("feesCard").textContent = "No fee setup yet";
    }

    const allComplaints = JSON.parse(localStorage.getItem("complaints")) || [];
    const studentComplaints = allComplaints.filter(c => c.studentEmail === student.email);
    document.getElementById("complaintCard").textContent = studentComplaints.length;

    const notices = JSON.parse(localStorage.getItem("notices")) || [];
    document.getElementById("noticeCard").textContent = notices.length;

    const latestNoticeEl = document.getElementById("latestNotice");
    if (notices.length > 0) {
        const latestNotice = notices[notices.length - 1];
        const noticeContent = typeof latestNotice === "string"
            ? latestNotice
            : latestNotice.content || latestNotice.text || "";
        const noticeTitle = typeof latestNotice === "string"
            ? "Latest Notice"
            : latestNotice.title || "Latest Notice";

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

document.addEventListener("visibilitychange", function() {
    if (!document.hidden) {
        student = getCurrentStudent();
        displayDashboard();
    }
});

displayDashboard();