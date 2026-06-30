// ==========================================
// NOTICES PAGE - notices.js
// ==========================================

// Initialize page
initPage("notices");

// Get current student
let student = getCurrentStudent();

// Load and display all notices
function loadNotices() {
    let notices = JSON.parse(localStorage.getItem("notices")) || [];
    let noticesList = document.getElementById("noticesList");

    if (notices.length === 0) {
        noticesList.innerHTML = `
            <div class="empty-state">
                <p>No notices available at the moment.</p>
            </div>
        `;
        return;
    }

    noticesList.innerHTML = "";

    notices.forEach((notice, index) => {
        // Handle both string notices and object notices
        let noticeContent = typeof notice === "string" ? notice : notice.content || notice.text || "";
        let noticeDate = notice.date || new Date().toLocaleDateString();
        let noticeTitle = notice.title || "Hostel Notice";

        let noticeHTML = `
            <div class="notice-box animate-slideIn">
                <div class="notice-header">
                    <h4>${noticeTitle}</h4>
                    <span class="notice-date">${noticeDate}</span>
                </div>
                <p>${noticeContent}</p>
            </div>
        `;

        noticesList.innerHTML += noticeHTML;
    });
}

// Reload notices when page becomes visible
document.addEventListener("visibilitychange", function() {
    if (!document.hidden) {
        loadNotices();
    }
});

// Load notices on page load
loadNotices();