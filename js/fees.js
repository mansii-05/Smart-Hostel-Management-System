// ==========================================
// FEES PAGE - fees.js
// ==========================================

let currentStudent = null;

function getFeeSettings() {
    const stored = JSON.parse(localStorage.getItem("feeSettings")) || {};
    return {
        hostelFee: Number(stored.hostelFee || 0),
        messFee: Number(stored.messFee || 0)
    };
}

function saveFeeSettings(settings) {
    localStorage.setItem("feeSettings", JSON.stringify(settings));
}

function getStudentPayments() {
    return JSON.parse(localStorage.getItem("studentPayments")) || [];
}

function saveStudentPayments(payments) {
    localStorage.setItem("studentPayments", JSON.stringify(payments));
}

function getStudentPaymentRecord(studentEmail, payments = getStudentPayments()) {
    return payments.find(payment => payment.studentEmail === studentEmail) || null;
}

function ensureStudentPaymentRecord(studentEmail, payments) {
    let payment = getStudentPaymentRecord(studentEmail, payments);
    if (!payment) {
        payment = {
            studentEmail,
            hostelPaid: false,
            messPaid: false,
            paymentDate: ""
        };
        payments.push(payment);
    }
    return payment;
}

function getPaymentSummary(studentEmail) {
    const settings = getFeeSettings();
    const payments = getStudentPayments();
    const payment = getStudentPaymentRecord(studentEmail, payments) || {
        studentEmail,
        hostelPaid: false,
        messPaid: false,
        paymentDate: ""
    };

    const hostelAmount = Number(settings.hostelFee || 0);
    const messAmount = Number(settings.messFee || 0);
    const totalAmount = hostelAmount + messAmount;
    const totalPaid = (payment.hostelPaid ? hostelAmount : 0) + (payment.messPaid ? messAmount : 0);
    const pendingAmount = totalAmount - totalPaid;

    return {
        hostelFee: hostelAmount,
        messFee: messAmount,
        totalAmount,
        totalPaid,
        pendingAmount,
        status: pendingAmount > 0 ? "Pending" : "Paid",
        payment
    };
}

function renderStudentView() {
    if (!currentStudent) return;

    const summary = getPaymentSummary(currentStudent.email);
    document.getElementById("hostelFeeValue").textContent = `₹${summary.hostelFee.toLocaleString()}`;
    document.getElementById("messFeeValue").textContent = `₹${summary.messFee.toLocaleString()}`;
    document.getElementById("totalFeeValue").textContent = `₹${summary.totalAmount.toLocaleString()}`;
    document.getElementById("paymentStatusValue").textContent = summary.status;
    document.getElementById("paymentSummaryNote").textContent = summary.status === "Paid"
        ? "Your hostel and mess payments are already completed."
        : "The Pay Now button simulates payment and can be connected to a real gateway later.";

    const payButton = document.getElementById("payNowButton");
    payButton.disabled = summary.status === "Paid";
    payButton.textContent = summary.status === "Paid" ? "Paid" : "Pay Now";
}

function handleStudentPayment() {
    if (!currentStudent) return;

    const payments = getStudentPayments();
    const payment = ensureStudentPaymentRecord(currentStudent.email, payments);
    payment.hostelPaid = true;
    payment.messPaid = true;
    payment.paymentDate = new Date().toLocaleDateString("en-GB");

    saveStudentPayments(payments);
    notifyFeeUpdate();
    renderStudentView();
    showNotification("Payment completed successfully. Your fee status is now Paid.", "success");
}

function renderAdminSettingsForm() {
    const settings = getFeeSettings();
    document.getElementById("hostelFeeInput").value = settings.hostelFee;
    document.getElementById("messFeeInput").value = settings.messFee;
}

function renderAdminTable() {
    const students = JSON.parse(localStorage.getItem("students")) || [];
    const payments = getStudentPayments();
    const settings = getFeeSettings();
    const tableBody = document.getElementById("adminFeesTableBody");

    if (students.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="7" style="text-align: center; padding: 25px;">No students available.</td>
            </tr>
        `;
        return;
    }

    tableBody.innerHTML = students.map(student => {
        const payment = getStudentPaymentRecord(student.email, payments) || {
            hostelPaid: false,
            messPaid: false,
            paymentDate: ""
        };
        const hostelAmount = Number(settings.hostelFee || 0);
        const messAmount = Number(settings.messFee || 0);
        const totalPaid = (payment.hostelPaid ? hostelAmount : 0) + (payment.messPaid ? messAmount : 0);
        const pendingAmount = hostelAmount + messAmount - totalPaid;
        const status = pendingAmount > 0 ? "Pending" : "Paid";

        return `
            <tr>
                <td>${student.name}</td>
                <td><span class="badge ${payment.hostelPaid ? "badge-paid" : "badge-pending"}">${payment.hostelPaid ? "Paid" : "Pending"}</span></td>
                <td><span class="badge ${payment.messPaid ? "badge-paid" : "badge-pending"}">${payment.messPaid ? "Paid" : "Pending"}</span></td>
                <td>₹${totalPaid.toLocaleString()}</td>
                <td>₹${pendingAmount.toLocaleString()}</td>
                <td>${payment.paymentDate || "—"}</td>
                <td><span class="badge ${status === "Paid" ? "badge-paid" : "badge-pending"}">${status}</span></td>
            </tr>
        `;
    }).join("");
}

function handleFeeSettingsSubmit(event) {
    event.preventDefault();

    const hostelFee = Number(document.getElementById("hostelFeeInput").value || 0);
    const messFee = Number(document.getElementById("messFeeInput").value || 0);

    saveFeeSettings({ hostelFee, messFee });
    renderAdminTable();
    notifyFeeUpdate();
    showNotification("Fee settings updated successfully.", "success");
}

function notifyFeeUpdate() {
    localStorage.setItem("feeUpdateSignal", String(Date.now()));
    window.dispatchEvent(new Event("feesUpdated"));
}

function initializeFeesPage() {
    if (localStorage.getItem("adminLoggedIn") === "true") {
        document.getElementById("adminFeesPanel").style.display = "block";
        const studentPanel = document.getElementById("studentFeesPanel");
        if (studentPanel) studentPanel.style.display = "none";
        renderAdminSettingsForm();
        renderAdminTable();
        document.getElementById("feeSettingsForm").addEventListener("submit", handleFeeSettingsSubmit);
        return;
    }

    if (localStorage.getItem("loggedIn") !== "true") {
        window.location.href = "login.html";
        return;
    }

    currentStudent = getCurrentStudent();
    if (!currentStudent) return;

    initPage("fees");
    document.getElementById("studentFeesPanel").style.display = "block";
    document.getElementById("adminFeesPanel").style.display = "none";
    renderStudentView();
    const payButton = document.getElementById("payNowButton");
    if (payButton) {
        payButton.addEventListener("click", handleStudentPayment);
    }
}

window.addEventListener("storage", event => {
    if (event.key === "feeUpdateSignal") {
        if (localStorage.getItem("adminLoggedIn") === "true") {
            renderAdminSettingsForm();
            renderAdminTable();
        } else {
            renderStudentView();
        }
    }
});

window.addEventListener("feesUpdated", () => {
    if (localStorage.getItem("adminLoggedIn") === "true") {
        renderAdminSettingsForm();
        renderAdminTable();
    } else {
        renderStudentView();
    }
});

document.addEventListener("visibilitychange", function() {
    if (!document.hidden) {
        if (localStorage.getItem("adminLoggedIn") === "true") {
            renderAdminSettingsForm();
            renderAdminTable();
        } else {
            renderStudentView();
        }
    }
});

initializeFeesPage();
