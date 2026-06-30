// ==========================================
// FEES PAGE - fees.js
// ==========================================

// Initialize page
initPage("fees");

// Get current student
let student = getCurrentStudent();

// Load and display fee information
function loadFees() {
    let allFees = JSON.parse(localStorage.getItem("fees")) || [];
    let studentFees = allFees.filter(f => f.studentEmail === student.email) || [];

    let totalFees = 0;
    let paidFees = 0;
    let pendingFees = 0;

    // Calculate totals
    studentFees.forEach(fee => {
        totalFees += parseFloat(fee.amount) || 0;
        if (fee.status === "Paid") {
            paidFees += parseFloat(fee.amount) || 0;
        } else {
            pendingFees += parseFloat(fee.amount) || 0;
        }
    });

    // Display summary cards
    document.getElementById("totalFees").textContent = "₹" + totalFees.toLocaleString();
    document.getElementById("paidFees").textContent = "₹" + paidFees.toLocaleString();
    document.getElementById("pendingFees").textContent = "₹" + pendingFees.toLocaleString();

    // Display fee breakdown table
    let feesTableBody = document.getElementById("feesTableBody");

    if (studentFees.length === 0) {
        feesTableBody.innerHTML = `
            <tr>
                <td colspan="4" style="text-align: center; padding: 30px;">No fee records available.</td>
            </tr>
        `;
        return;
    }

    feesTableBody.innerHTML = "";

    studentFees.forEach(fee => {
        let statusBadge = `<span class="badge badge-${fee.status.toLowerCase()}">${fee.status}</span>`;
        
        let feeRow = `
            <tr>
                <td>${fee.description}</td>
                <td>₹${parseFloat(fee.amount).toLocaleString()}</td>
                <td>${statusBadge}</td>
                <td>${fee.dueDate}</td>
            </tr>
        `;

        feesTableBody.innerHTML += feeRow;
    });
}

// Load payment history
function loadPaymentHistory() {
    let allPayments = JSON.parse(localStorage.getItem("payments")) || [];
    let studentPayments = allPayments.filter(p => p.studentEmail === student.email) || [];

    let paymentList = document.getElementById("paymentList");

    if (studentPayments.length === 0) {
        paymentList.innerHTML = `
            <div class="empty-state">
                <p>No payments recorded yet.</p>
            </div>
        `;
        return;
    }

    paymentList.innerHTML = "";

    studentPayments.forEach(payment => {
        let paymentHTML = `
            <div class="payment-box animate-slideIn">
                <div class="payment-header">
                    <strong>₹${parseFloat(payment.amount).toLocaleString()}</strong>
                    <span class="badge badge-resolved">${payment.method}</span>
                </div>
                <p class="payment-date">
                    <small>Payment Date: ${payment.date}</small>
                </p>
                <p class="payment-description">
                    <small>${payment.description || "Payment received"}</small>
                </p>
            </div>
        `;

        paymentList.innerHTML += paymentHTML;
    });
}

// Reload data when page becomes visible
document.addEventListener("visibilitychange", function() {
    if (!document.hidden) {
        loadFees();
        loadPaymentHistory();
    }
});

// Load fees and payments on page load
loadFees();
loadPaymentHistory();
