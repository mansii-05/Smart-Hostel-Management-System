if(localStorage.getItem("adminLoggedIn") !== "true"){
    window.location.href = "admin-login.html";
}

let students =
    JSON.parse(localStorage.getItem("students"))
    || [];

let table =
    document.getElementById("studentTable");

students.forEach(function(student){

    table.innerHTML += `
    
    <tr>
        <td><img src="${student.photo}"></td>
        <td>${student.name}</td>
        <td>${student.roll}</td>
        <td>${student.email}</td>
        <td>${student.preference}</td>
        <td>${student.room}</td>
    </tr>

    `;
});

function logout(){

    localStorage.removeItem("adminLoggedIn");

    window.location.href =
        "admin-login.html";
}