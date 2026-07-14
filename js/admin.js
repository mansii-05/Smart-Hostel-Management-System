checkAdminLogin();
initAdminPage("dashboard");

const adminName = localStorage.getItem("adminName") || "Hostel Admin";

const totalStudentsEl = document.getElementById("totalStudents");
const totalRoomsEl = document.getElementById("totalRooms");
const occupiedRoomsEl = document.getElementById("occupiedRooms");
const availableRoomsEl = document.getElementById("availableRooms");
const complaintsCountEl = document.getElementById("complaintsCount");
const noticesCountEl = document.getElementById("noticesCount");
const feesCollectedEl = document.getElementById("feesCollected");
const feesPendingEl = document.getElementById("feesPending");
const todayDateEl = document.getElementById("todayDate");

document.getElementById("welcome").textContent = `Welcome Back, ${adminName} 👋`;

setTodayDate();
renderDashboard();

function setTodayDate() {
    const today = new Date();
    const options = { weekday: "long", month: "long", day: "numeric" };
    todayDateEl.textContent = today.toLocaleDateString("en-US", options);
}

function getLocalData(key) {
    return JSON.parse(localStorage.getItem(key)) || [];
}

function getFeeSummary(students) {
    const feeSettings = JSON.parse(localStorage.getItem("feeSettings")) || {};
    const hostelFee = Number(feeSettings.hostelFee || 0);
    const messFee = Number(feeSettings.messFee || 0);
    const payments = JSON.parse(localStorage.getItem("studentPayments")) || [];

    const totalRevenue = students.reduce((sum, student) => {
        const payment = payments.find(item => item.studentEmail === student.email) || {};
        return sum + (payment.hostelPaid ? hostelFee : 0) + (payment.messPaid ? messFee : 0);
    }, 0);

    const pendingFees = Math.max(0, students.length * (hostelFee + messFee) - totalRevenue);

    return { totalRevenue, pendingFees };
}

function renderDashboard() {
    const students = getLocalData("students");
    const rooms = getLocalData("rooms");
    const complaints = getLocalData("complaints");
    const notices = getLocalData("notices");
    const totalStudents = students.length;
    const totalRooms = rooms.length;
    const occupiedRooms = rooms.filter(room => Number(room.occupied ?? room.occupancy ?? 0) > 0).length;
    const availableRooms = rooms.filter(room => {
        const occupied = Number(room.occupied ?? room.occupancy ?? 0);
        return !room.capacity || occupied < Number(room.capacity);
    }).length;
    const complaintsCount = complaints.length;
    const noticesCount = notices.length;
    const feeSummary = getFeeSummary(students);

    totalStudentsEl.textContent = totalStudents;
    totalRoomsEl.textContent = totalRooms;
    occupiedRoomsEl.textContent = occupiedRooms;
    availableRoomsEl.textContent = availableRooms;
    complaintsCountEl.textContent = complaintsCount;
    noticesCountEl.textContent = noticesCount;
    feesCollectedEl.textContent = `₹${feeSummary.totalRevenue.toLocaleString()}`;
    feesPendingEl.textContent = `₹${feeSummary.pendingFees.toLocaleString()}`;
}

window.addEventListener("storage", event => {
    const dashboardDataKeys = ["students", "rooms", "complaints", "notices", "feeSettings", "studentPayments", "feeUpdateSignal"];
    if (dashboardDataKeys.includes(event.key)) {
        renderDashboard();
    }
});

window.addEventListener("feesUpdated", renderDashboard);

window.addEventListener("focus", renderDashboard);

document.addEventListener("visibilitychange", function() {
    if (!document.hidden) {
        renderDashboard();
    }
});

function logout() {
    localStorage.removeItem("adminLoggedIn");
    window.location.href = "admin-login.html";
}
