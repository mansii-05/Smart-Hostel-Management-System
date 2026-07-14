// ==========================================
// NOTICES PAGE - notices.js
// ==========================================

// Initialize page
if (localStorage.getItem("adminLoggedIn") === "true") {
    initAdminPage("notices");
} else {
    initPage("notices");
}

// Avoid redirecting admin users to student login
if (localStorage.getItem("adminLoggedIn") !== "true") {
    getCurrentStudent();
}

function addNotice() {
    const noticeText = document.getElementById("noticeText")?.value?.trim();
    if (!noticeText) {
        alert("Please enter a notice first.");
        return;
    }

    const notices = JSON.parse(localStorage.getItem("notices")) || [];
    const newNotice = {
        id: Date.now().toString(),
        title: "Admin Notice",
        content: noticeText,
        date: new Date().toLocaleDateString(),
        createdAt: new Date().toISOString()
    };

    notices.unshift(newNotice);
    localStorage.setItem("notices", JSON.stringify(notices));
    document.getElementById("noticeText").value = "";
    loadNotices();
    showNotification("Notice added successfully", "success");
}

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

    const sortedNotices = notices.slice().sort((a, b) => {
        const getTimestamp = notice => {
            if (typeof notice === "string") return 0;
            return new Date(notice.createdAt || 0).getTime() || Number(notice.id) || 0;
        };

        return getTimestamp(b) - getTimestamp(a);
    });

    noticesList.innerHTML = "";

    sortedNotices.forEach((notice, index) => {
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
