// Check Admin Login
if (localStorage.getItem("adminLoggedIn") !== "true") {
    window.location.href = "admin-login.html";
}

// Load Data
let students = JSON.parse(localStorage.getItem("students")) || [];
let fees = JSON.parse(localStorage.getItem("fees")) || [];

let studentSelect = document.getElementById("studentSelect");
let feeTable = document.getElementById("feeTable");

// -----------------------------
// Load Students in Dropdown
// -----------------------------
students.forEach(function(student){

    studentSelect.innerHTML += `

        <option value="${student.email}">
            ${student.name}
        </option>

    `;

});

// -----------------------------
// Display Fee Table
// -----------------------------
displayFees();

function displayFees(){

    feeTable.innerHTML = "";

    fees.forEach(function(fee){

        feeTable.innerHTML += `

        <tr>

            <td>${fee.studentName}</td>

            <td>${fee.feeType}</td>

            <td>₹${fee.amount}</td>

            <td>${fee.status}</td>

            <td>${fee.dueDate}</td>

        </tr>

        `;

    });

}

// -----------------------------
// Assign Fee
// -----------------------------
function assignFee(){

    let email = studentSelect.value;

    let feeType = document.getElementById("feeType").value;

    let amount = document.getElementById("amount").value;

    let dueDate = document.getElementById("dueDate").value;

    let status = document.getElementById("status").value;

    if(email==="" || amount==="" || dueDate===""){

        alert("Please fill all fields.");

        return;

    }

    let student = students.find(function(s){

        return s.email===email;

    });

    fees.push({

        studentEmail: email,

        studentName: student.name,

        feeType: feeType,

        amount: Number(amount),

        dueDate: dueDate,

        status: status,

        createdOn: new Date().toLocaleDateString()

    });

    localStorage.setItem(

        "fees",

        JSON.stringify(fees)

    );

    alert("Fee Assigned Successfully!");

    document.getElementById("amount").value="";
    document.getElementById("dueDate").value="";
    document.getElementById("status").value="Pending";
    studentSelect.value="";

    displayFees();

}

// -----------------------------
// Logout
// -----------------------------
function logout(){

    localStorage.removeItem("adminLoggedIn");

    window.location.href="admin-login.html";

}